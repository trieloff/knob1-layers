// HID over GATT. Pairing requires an explicit physical action and a host PIN.
#include "Radio.h"
#include <stdatomic.h>
#include <string.h>
#include <stdio.h>
#include "nvs_flash.h"
#include "esp_timer.h"
#include "esp_mac.h"
#include "nimble/nimble_port.h"
#include "nimble/nimble_port_freertos.h"
#include "host/ble_hs.h"
#include "host/ble_sm.h"
#include "host/ble_store.h"
#include "services/gap/ble_svc_gap.h"
#include "services/gatt/ble_svc_gatt.h"
#include "tusb.h"

extern void ble_store_config_init(void);
static uint8_t slot=1;
static bool storageReady;
extern esp_err_t __real_nvs_open(const char *,nvs_open_mode_t,nvs_handle_t *);
// Give the SDK its own names for bonds and PHY data within the existing NVS.
// Never allow the Arduino automatic erase path.
esp_err_t __wrap_nvs_open(const char *ns,nvs_open_mode_t mode,nvs_handle_t *out) {
    char name[16];
    slot_namespace(name,ns,slot);
    return __real_nvs_open(name,mode,out);
}
esp_err_t __wrap_nvs_flash_erase(void) { return ESP_ERR_NOT_SUPPORTED; }

// Keep the namespace and radio identity fixed for the lifetime of the stack.
// Only a physical slot selection writes this byte. A normal boot still uses USB.
bool radio_load_slot(void) {
    if (nvs_flash_init()!=ESP_OK) return false;
    nvs_handle_t h;
    esp_err_t e=__real_nvs_open("knob_profiles",NVS_READONLY,&h);
    uint8_t saved=1;
    if (e==ESP_OK) {
        e=nvs_get_u8(h,"selected",&saved);
        nvs_close(h);
    }
    if ((e!=ESP_OK && e!=ESP_ERR_NVS_NOT_FOUND) || !valid_slot(saved)) return false;
    slot=saved;
    storageReady=true;
    return true;
}
unsigned radio_slot(void) { return slot; }
bool radio_save_slot(unsigned next) {
    if (!storageReady || !valid_slot(next)) return false;
    nvs_handle_t h;
    if (__real_nvs_open("knob_profiles",NVS_READWRITE,&h)!=ESP_OK) return false;
    uint8_t saved=0;
    bool ok=nvs_set_u8(h,"selected",next)==ESP_OK && nvs_commit(h)==ESP_OK &&
            nvs_get_u8(h,"selected",&saved)==ESP_OK && saved==next;
    nvs_close(h);
    return ok;
}

static const uint8_t map[]={
    TUD_HID_REPORT_DESC_KEYBOARD(HID_REPORT_ID(1)),
    TUD_HID_REPORT_DESC_MOUSE(HID_REPORT_ID(2)),
    TUD_HID_REPORT_DESC_CONSUMER(HID_REPORT_ID(4))
};
static const uint8_t info[]={0x11,1,0,2}, pnp[]={2,0x3a,0x30,2,0,0,2};
static uint16_t handle[5];
static atomic_int status=RADIO_OFF,connection=BLE_HS_CONN_HANDLE_NONE;
static atomic_bool synced,enabled,authenticated,requestPair;
static atomic_uint subscribed,deadline;
static atomic_int lastReason;
static atomic_uchar battery=0;
static uint32_t ms(void) { return (uint32_t)(esp_timer_get_time()/1000); }
static bool pairing(void) { return requestPair && (int32_t)(deadline-ms())>0; }
static int read_value(uint16_t conn,uint16_t attr,struct ble_gatt_access_ctxt *ctxt,void *arg) {
    (void)conn; (void)attr;
    if (ctxt->op==BLE_GATT_ACCESS_OP_WRITE_CHR) return 0;
    int type=(int)(intptr_t)arg;
    uint8_t buf[8]={0};
    const uint8_t *p=buf;
    int len=1;
    switch(type) {
        case 10: p=map; len=sizeof(map); break;
        case 11: p=info; len=sizeof(info); break;
        case 12: p=pnp; len=sizeof(pnp); break;
        case 13: buf[0]=battery; break;
        case 1: len=8; break;
        case 2: len=5; break;
        case 4: len=2; break;
        case 21: case 22: case 24: case 25:
            buf[0]=type==25 ? 1 : type-20;
            buf[1]=type==25 ? 2 : 1;
            len=2; break;
    }
    return os_mbuf_append(ctxt->om,p,len)==0 ? 0 : BLE_ATT_ERR_INSUFFICIENT_RES;
}
#define UUID(x) BLE_UUID16_DECLARE(x)
#define VALUE(x,f,i) { .uuid=UUID(x),.access_cb=read_value,.arg=(void*)(intptr_t)i,.flags=f }
// macOS starts HID discovery while the user is still typing the PIN.
// Gate discovery itself on authentication, keeping existing handles stable.
#define HID_READ (BLE_GATT_CHR_F_READ|BLE_GATT_CHR_F_READ_ENC|BLE_GATT_CHR_F_READ_AUTHEN)
#define HID_WRITE (BLE_GATT_CHR_F_WRITE_NO_RSP|BLE_GATT_CHR_F_WRITE_ENC|BLE_GATT_CHR_F_WRITE_AUTHEN)
#define HID_NOTIFY (BLE_GATT_CHR_F_NOTIFY|BLE_GATT_CHR_F_NOTIFY_INDICATE_ENC|BLE_GATT_CHR_F_NOTIFY_INDICATE_AUTHEN)
#define REF(i) (struct ble_gatt_dsc_def[]){{.uuid=UUID(0x2908),.att_flags=BLE_ATT_F_READ|BLE_ATT_F_READ_ENC|BLE_ATT_F_READ_AUTHEN,.access_cb=read_value,.arg=(void*)(intptr_t)(20+i)},{0}}
#define INPUT(i) { .uuid=UUID(0x2a4d),.access_cb=read_value,.arg=(void*)(intptr_t)i,.descriptors=REF(i),.flags=HID_READ|HID_NOTIFY,.val_handle=&handle[i] }
static const struct ble_gatt_svc_def services[]={
    {.type=BLE_GATT_SVC_TYPE_PRIMARY,.uuid=UUID(0x180a),.characteristics=(struct ble_gatt_chr_def[]){
        VALUE(0x2a50,BLE_GATT_CHR_F_READ,12),{0}}},
    {.type=BLE_GATT_SVC_TYPE_PRIMARY,.uuid=UUID(0x180f),.characteristics=(struct ble_gatt_chr_def[]){
        VALUE(0x2a19,BLE_GATT_CHR_F_READ,13),{0}}},
    {.type=BLE_GATT_SVC_TYPE_PRIMARY,.uuid=UUID(0x1812),.characteristics=(struct ble_gatt_chr_def[]){
        VALUE(0x2a4a,HID_READ,11),
        VALUE(0x2a4b,HID_READ,10),
        VALUE(0x2a4c,HID_WRITE,0),
        INPUT(1),INPUT(2),INPUT(4),
        {.uuid=UUID(0x2a4d),.access_cb=read_value,.descriptors=REF(5),
         .flags=HID_READ|HID_WRITE|BLE_GATT_CHR_F_WRITE},
        {0}}},
    {0}
};
static bool known(const ble_addr_t *peer) {
    ble_addr_t peers[CONFIG_BT_NIMBLE_MAX_BONDS];
    int count=0;
    if (ble_store_util_bonded_peers(peers,&count,CONFIG_BT_NIMBLE_MAX_BONDS)) return false;
    for (int i=0;i<count;i++) if (!ble_addr_cmp(peer,&peers[i])) return true;
    return false;
}
static void disconnect_peer(void) {
    int c=connection;
    if (c!=BLE_HS_CONN_HANDLE_NONE) ble_gap_terminate(c,BLE_ERR_REM_USER_CONN_TERM);
}
static int gap(struct ble_gap_event *event,void *unused) {
    (void)unused;
    struct ble_gap_conn_desc d;
    switch(event->type) {
    case BLE_GAP_EVENT_CONNECT:
        if (event->connect.status) break;
        connection=event->connect.conn_handle;
        if (!enabled || ble_gap_conn_find(connection,&d) || (!pairing() && !known(&d.peer_id_addr))) {
            disconnect_peer(); break;
        }
        ble_gap_security_initiate(connection);
        break;
    case BLE_GAP_EVENT_PASSKEY_ACTION:
        if (pairing() && event->passkey.params.action==BLE_SM_IOACT_INPUT) status=RADIO_PIN;
        else disconnect_peer();
        break;
    case BLE_GAP_EVENT_ENC_CHANGE:
        if (enabled && event->enc_change.conn_handle==connection &&
            !event->enc_change.status && !ble_gap_conn_find(connection,&d) &&
            d.sec_state.encrypted && d.sec_state.authenticated && d.sec_state.key_size==16) {
            lastReason=0;
            authenticated=true;
            requestPair=false;
            status=RADIO_VERIFY;
        } else disconnect_peer();
        break;
    case BLE_GAP_EVENT_REPEAT_PAIRING:
        if (!pairing() || ble_gap_conn_find(connection,&d)) return BLE_GAP_REPEAT_PAIRING_IGNORE;
        ble_store_util_delete_peer(&d.peer_id_addr);
        return BLE_GAP_REPEAT_PAIRING_RETRY;
    case BLE_GAP_EVENT_SUBSCRIBE:
        if (event->subscribe.conn_handle!=connection) break;
        for (int id=1;id<=4;id++) if (handle[id] && handle[id]==event->subscribe.attr_handle) {
            if (event->subscribe.cur_notify) atomic_fetch_or(&subscribed,1u<<id);
            else atomic_fetch_and(&subscribed,~(1u<<id));
        }
        break;
    case BLE_GAP_EVENT_DISCONNECT:
        lastReason=event->disconnect.reason;
        authenticated=false; subscribed=0;
        connection=BLE_HS_CONN_HANDLE_NONE;
        if (status!=RADIO_TIMEOUT && status!=RADIO_REPLACE && status!=RADIO_FAULT) status=enabled ? (pairing()?RADIO_PAIR:RADIO_WAIT) : RADIO_OFF;
        break;
    }
    return 0;
}

static void advertise(void) {
    static const ble_uuid16_t hid=BLE_UUID16_INIT(0x1812);
    struct ble_hs_adv_fields f={0};
    f.flags=BLE_HS_ADV_F_DISC_GEN|BLE_HS_ADV_F_BREDR_UNSUP;
    f.uuids16=&hid; f.num_uuids16=1; f.uuids16_is_complete=1;
    f.appearance=0x03c1; f.appearance_is_present=1;
    f.name=(const uint8_t*)slot_name(slot); f.name_len=strlen(slot_name(slot)); f.name_is_complete=1;
    struct ble_gap_adv_params p={0};
    p.conn_mode=BLE_GAP_CONN_MODE_UND; p.disc_mode=BLE_GAP_DISC_MODE_GEN;
    p.itvl_min=80; p.itvl_max=160;
    if (ble_gap_adv_set_fields(&f) || ble_gap_adv_start(BLE_OWN_ADDR_RANDOM,NULL,BLE_HS_FOREVER,&p,gap,NULL))
        status=RADIO_FAULT;
}
static void sync_radio(void) {
    uint8_t addr[6],mac[6];
    if (esp_read_mac(mac,ESP_MAC_BT)!=ESP_OK) { status=RADIO_FAULT; return; }
    slot_address(addr,mac,slot);
    if (ble_hs_id_set_rnd(addr)) { status=RADIO_FAULT; return; }
    synced=true;
}
static void host(void *arg) {
    (void)arg;
    nimble_port_run();
    nimble_port_freertos_deinit();
}
static bool init(void) {
    if (!storageReady || nimble_port_init()!=ESP_OK) return false;
    ble_hs_cfg.sync_cb=sync_radio;
    ble_hs_cfg.sm_io_cap=BLE_HS_IO_KEYBOARD_ONLY;
    ble_hs_cfg.sm_bonding=1; ble_hs_cfg.sm_mitm=1; ble_hs_cfg.sm_sc=1;
    ble_hs_cfg.sm_our_key_dist=ble_hs_cfg.sm_their_key_dist=BLE_SM_PAIR_KEY_DIST_ENC|BLE_SM_PAIR_KEY_DIST_ID;
    ble_svc_gap_init(); ble_svc_gatt_init();
    ble_svc_gap_device_name_set(slot_name(slot));
    ble_svc_gap_device_appearance_set(0x03c1);
    if (ble_gatts_count_cfg(services) || ble_gatts_add_svcs(services)) return false;
    ble_store_config_init();
    nimble_port_freertos_init(host);
    return true;
}
bool radio_ready(void) { return synced; }
void radio_route(int route) {
    static bool launched=false;
    if (route==ROUTE_USB) {
        enabled=false; requestPair=false;
        if (synced) { ble_gap_adv_stop(); disconnect_peer(); }
        status=RADIO_OFF;
        return;
    }
    if (!launched) {
        launched=true; status=RADIO_INIT;
        if (!init()) { status=RADIO_FAULT; return; }
    }
    if (route==ROUTE_TEST) { status=RADIO_OFF; return; }
    if (route==ROUTE_REPLACE && status!=RADIO_REPLACE) return;
    if (route==ROUTE_PAIR || route==ROUTE_REPLACE) {
        enabled=false; requestPair=false;
        if (synced) { ble_gap_adv_stop(); disconnect_peer(); }
        ble_addr_t peers[CONFIG_BT_NIMBLE_MAX_BONDS];
        int n=0;
        if (ble_store_util_bonded_peers(peers,&n,CONFIG_BT_NIMBLE_MAX_BONDS) || n>1) {
            status=RADIO_FAULT; return;
        }
        if (n && route==ROUTE_PAIR) { status=RADIO_REPLACE; return; }
        if (n && (connection!=BLE_HS_CONN_HANDLE_NONE || ble_store_util_delete_peer(&peers[0]))) {
            status=RADIO_FAULT; return;
        }
        route=ROUTE_PAIR;
    }
    lastReason=0;
    deadline=ms()+90000;
    requestPair=(route==ROUTE_PAIR);
    enabled=true;

    status=requestPair ? RADIO_PAIR : RADIO_WAIT;
}
void radio_tick(int percent) {
    if (percent>=0 && percent<=100) battery=percent;
    if (!enabled || !synced || status==RADIO_FAULT) return;
    if (requestPair && !pairing()) {
        requestPair=false; enabled=false; status=RADIO_TIMEOUT;
        ble_gap_adv_stop(); disconnect_peer(); return;
    }
    if (authenticated) status=radio_has_inputs(true,subscribed) ? RADIO_LINK : RADIO_VERIFY;
    if (connection==BLE_HS_CONN_HANDLE_NONE && !ble_gap_adv_active()) advertise();
}
int radio_state(void) { return status; }
int radio_reason(void) { return lastReason; }
unsigned radio_subscriptions(void) { return subscribed; }
unsigned radio_seconds(void) {
    int32_t left=(int32_t)(deadline-ms());
    return requestPair && left>0 ? (unsigned)(left+999)/1000 : 0;
}
bool radio_input(uint32_t pin) {
    if (status!=RADIO_PIN || !pairing() || pin>999999) return false;
    struct ble_sm_io io={0};
    io.action=BLE_SM_IOACT_INPUT; io.passkey=pin;
    status=RADIO_VERIFY;
    int err=ble_sm_inject_io(connection,&io);
    if (err) { lastReason=err; disconnect_peer(); }
    return err==0;
}
bool radio_send(unsigned id,const void *bytes,unsigned size) {
    if (!enabled || !authenticated || status!=RADIO_LINK || id>4) return false;
    if (!(subscribed&(1u<<id))) return id!=1;
    struct os_mbuf *buf=ble_hs_mbuf_from_flat(bytes,size);
    return buf && !ble_gatts_notify_custom(connection,handle[id],buf);
}

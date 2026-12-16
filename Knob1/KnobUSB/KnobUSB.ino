// Knob.1 ANSI USB + BLE HID. Optional local supervision over USB.
// Application only. Leave the stock bootloader and partition table intact.
#include <Arduino.h>
#include <USB.h>
#include <USBHIDKeyboard.h>
#include <USBHIDConsumerControl.h>
#include <driver/gpio.h>
#include <esp_timer.h>
#include <esp_random.h>
#include <USBCDC.h>
#include <esp32-hal-tinyusb.h>
#include <esp_sleep.h>
#include <USBHIDMouse.h>
#include "Controls.h"
#include "Panel.h"
#include <atomic>
#include "LayerLights.h"
#include "ChargeTrace.h"
#include "ChargeApproval.h"

#ifndef KNOB_EXPERIMENT
#error "Use build.sh for the custom startup and the ELF checks"
#endif
#if !CONFIG_IDF_TARGET_ESP32S3 || ARDUINO_USB_MODE
#error "Choose the ESP32-S3 TinyUSB target"
#endif

namespace {
constexpr int rowPins[] = {4,5,6,45,1,42};
constexpr int colPins[] = {48,47,21,14,13,12,11,10,46,3,18,17,43,41};
static_assert(sizeof(rowPins)/sizeof(int)==knob::rows);
static_assert(sizeof(colPins)/sizeof(int)==knob::cols);
USBHIDKeyboard keyboard;
USBHIDConsumerControl consumer;
USBHIDRelativeMouse mouse;
USBHID reports;
USBCDC service;
WiredPower power;
uint32_t frames=0;
bool armed=false;
bool neutral=true;
charging::Button chargeButton;
std::atomic<int> chargeCommand{0},chargeWhy{0},chargeMa{0},chargeLeft{0};
std::atomic<charging::State> chargeState{charging::off};
std::atomic<bool> trialPassed{false},chargeBusy{false},switchOff{false};
bool stopCharging() {
    // The peripheral task owns every I2C transaction, including shutdown.
    if (!chargeBusy.load() && !chargeCommand.load()) return true;
    chargeCommand=-1;
    for (int n=0;n<600 && (chargeBusy.load() || chargeCommand.load());++n) vTaskDelay(1);
    return !chargeBusy.load() && !chargeCommand.load();
}
void recovery() {
    if (!stopCharging()) return;
    usb_persist_restart(RESTART_BOOTLOADER);
    esp_restart();
}
struct Packet {
    knob::Report keys{};
    bool pointer=false;
    knob::Pointer move{};
    bool ble=false;
};
QueueHandle_t output,displays,dials,transports;
std::atomic<bool> useBle{false},wired{true},panelReady{false},inputsReady{false};
std::atomic<int> cell{-1},soc{-1};
std::atomic<unsigned> badPower{0};
void put(Packet p) {
    p.ble=useBle.load();
    if (xQueueSend(output,&p,0)!=pdTRUE) {
        xQueueReset(output);
        Packet release{}; release.ble=p.ble;
        xQueueSend(output,&release,0);
        release.pointer=true;
        xQueueSend(output,&release,0);
        xQueueSend(output,&p,0);
    }
}
void enqueue(const knob::Report& r) { put({r}); }
void point(knob::Pointer move) { put({{},true,move}); }
int routeRequest=-1;
// Only a one-shot slot change may request wireless at the next software reset.
RTC_NOINIT_ATTR uint32_t resumeSlot;
constexpr uint32_t slotMagic=0x534c4f00;
void requestRoute(int value) { routeRequest=value; }
knob::Controls keys(enqueue,point,requestRoute);
void drawPanel(void*) {
    Panel display;
    if (!display.begin()) { vTaskDelete(nullptr); return; }
    Dashboard next;
    for (;;) {
        xQueueReceive(displays,&next,portMAX_DELAY);
        if (!display.render(next)) { panelReady=false; display.brightness(0); vTaskDelete(nullptr); return; }
        panelReady=true;
    }
}
void bluetooth(void*) {
    int route=2;
    for (;;) {
        if (xQueueReceive(transports,&route,pdMS_TO_TICKS(40))==pdTRUE) radio_route(route);
        radio_tick(soc.load());
    }
}
struct LightRequest { bool active; knob::Layer layer; };
QueueHandle_t lightRequests;
std::atomic<const char*> lightState{"off"};
std::atomic<int> diagnostics{0},preflight{-1};
std::atomic<uint32_t> hostBeat{0};
std::atomic<unsigned> hostLimit{charging::defaultLimit};
#ifdef KNOB_SESSION_TOKEN
static_assert(sizeof(KNOB_SESSION_TOKEN)==33, "Private USB session token must be 32 characters");
#define CHARGE_AUTH "header"
#else
#define CHARGE_AUTH "code"
#endif
charging::Approval approval;
bool hostUsed=false,hostProbed=false;
char powerSummary[448];
constexpr int traceBase=4;
void peripherals(void*) {
    // The sample history lives in static RAM, outside this task's 4 KiB stack.
    static charging::Guard charger;
    LayerLights lights;
    LightRequest request{};
    knob::Dial decoders[2]{};
    bool running=false,failed=false;
    inputsReady=power.inputs();
    uint32_t lastPower=0;
    int missing=0,present=0,offCount=0,onCount=0;
    for (;;) {
        xQueueReceive(lightRequests,&request,pdMS_TO_TICKS(1));
        uint8_t pins=0;
        if (inputsReady && power.readDials(pins)) {
            for (int i=0;i<2;i++) {
                int step=-decoders[i].sample(pins>>(2+i*2))*(i+1);
                if (step) xQueueSend(dials,&step,0);
            }
        }
        uint32_t now=uint32_t(esp_timer_get_time()/1000);
        if (now-lastPower>=250 || chargeCommand.load()) {
            lastPower=now;
            bool usb=false,sw=false;
            bool valid=power.cable(usb,sw);
            int mv=-1,pct=-1;
            bool gauge=power.battery(mv,pct);
            cell=gauge?mv:-1; soc=gauge?pct:-1;
            if (valid) {
                if (usb) { missing=0; if (present<3) ++present; }
                else { present=0; if (missing<3) ++missing; }
                if (present==3) wired=true;
                if (missing==3) wired=false;
                if (usb && !sw) { onCount=0; if (offCount<4) ++offCount; }
                else { offCount=0; if (onCount<4) ++onCount; }
                if (offCount==4) switchOff=true;
                if (onCount==4) switchOff=false;
            }
            chargeBusy=true;
            int cmd=chargeCommand.exchange(0);
            bool supplied=valid && usb && present==3 && gauge && inputsReady.load() &&
                          !failed && tud_mounted() && !tud_suspended();
            int test=preflight.load();
            if (test==-2 && !charger.active() && !cmd)
                preflight=charger.preflight(power,supplied);
            else {
                bool probing=test==-3;
                bool beginProbe=probing && !charger.active() && !cmd;
                if (test==-2 || (probing && !charger.active() && cmd)) preflight=charging::port;
                uint32_t beat=hostBeat.load();
                bool presentHost=panelReady.load() && !useBle.load() && tud_ready() &&
                    charging::fresh(uint32_t(esp_timer_get_time()/1000),beat);
                charger.tick(power,now,supplied,cmd==1,cmd<0,cmd==2 || beginProbe,presentHost,beginProbe,hostLimit.load());
                if (probing && !charger.active())
                    preflight=(charger.probeOnly && charger.state==charging::off && !charger.dirty)
                        ? charging::ok : charger.reason==charging::ok ? charging::port : charger.reason;
            }
            chargeWhy=charger.reason;
            chargeMa=charger.milliamps;
            trialPassed=charger.passed;
            uint32_t elapsed=now-charger.started;
            chargeLeft=charger.state==charging::trial ? (charging::trialMs-elapsed+999)/1000 :
                charger.state==charging::running ? (charging::sessionMs-elapsed+59999)/60000 : 0;
            chargeState=charger.state;
            chargeBusy=charger.active() || charger.dirty;
            bool safe=valid && (usb || (sw && gauge && mv>=3450 && mv<=4250 && pct>=5));
            badPower=safe ? 0u : badPower.load()+1;
        }
        const int requestCode=diagnostics.load();
        if (requestCode>=traceBase) {
            charging::formatTrace(powerSummary,sizeof(powerSummary),charger,unsigned(requestCode-traceBase));
            diagnostics=2;
        } else if (requestCode==3) {
            charging::formatSample(powerSummary,sizeof(powerSummary),"Sample",charger.sampleMs,charger.last);
            diagnostics=2;
        } else if (requestCode==1) {
            power.diagnostic(powerSummary,sizeof(powerSummary));
            diagnostics=2;
        }
        bool enable=request.active && wired.load() && badPower.load()==0;
        if (failed || (!enable && !running)) continue;
        if (enable) {
            if (!running) running=lights.start(power);
            failed=!running || !lights.show(request.layer);
            if (!failed) { lightState="ready"; continue; }
        }
        if (running) lights.show(knob::Layer::base);
        if (!power.lightPower(false)) failed=true;
        running=false;
        lightState=failed ? "fault" : "off";
    }
}
bool deliver(bool ble,uint8_t id,const void* bytes,size_t len) {
    if (ble) return radio_send(id,bytes,len);
    return reports.ready() && reports.SendReport(id,bytes,len);
}
void sendReports(void*) {
    Packet packet;
    knob::Report sent[2]{};
    for (;;) {
        xQueueReceive(output,&packet,portMAX_DELAY);
        bool ble=packet.ble;
        knob::Report &prev=sent[ble];
        auto& next=packet.keys;
        for (int attempt=0;;attempt++) {
            bool ok=true;
            if (packet.pointer) ok=deliver(ble,2,&packet.move,sizeof(packet.move));
            else {
                if (next.mods!=prev.mods || memcmp(next.keys,prev.keys,6)) {
                    KeyReport msg{};
                    msg.modifiers=next.mods;
                    memcpy(msg.keys,next.keys,6);
                    ok=deliver(ble,1,&msg,sizeof(msg));
                }
                if (ok && next.media!=prev.media) ok=deliver(ble,4,&next.media,2);
                if (ok) prev=next;
            }
            if (ok) break;
            if (attempt>=8 || (ble && radio_state()!=RADIO_LINK) || (!ble && !tud_ready())) {
                prev={};
                if (ble ? radio_state()==RADIO_LINK : tud_ready()) {
                    KeyReport empty{}; knob::Pointer none{}; uint16_t silent=0;
                    deliver(ble,1,&empty,sizeof(empty)); deliver(ble,2,&none,sizeof(none)); deliver(ble,4,&silent,2);
                }
                break;
            }
            vTaskDelay(pdMS_TO_TICKS(3));
        }
    }
}
uint32_t activity=0,pin=0;
uint8_t digits=0;
struct Contact {
    uint32_t changedAt=0;
    bool last=false,stable=false;
};
Contact contacts[knob::count];
void control(int p,bool pressed,uint32_t now) {
    if (pressed) activity=now;
    // The local stop key always takes priority, including during pairing.
    auto chargingNow=chargeState.load();
    if (p==knob::pos(0,9) && pressed &&
        (chargingNow==charging::checking || chargingNow==charging::trial ||
         chargingNow==charging::running || chargeCommand.load()>0 ||
         approval.phase==charging::Approval::waiting || approval.phase==charging::Approval::granted)) {
        approval.cancel();
        chargeButton.edge(true,true,true,now);
        chargeCommand=-1;
        return;
    }
    if (switchOff.load() && wired.load()) {
        auto cs=chargeState.load();
        bool active=cs==charging::trial || cs==charging::running || cs==charging::checking;
        if (p==knob::pos(0,9)) {
            chargeButton.edge(pressed,active || contacts[knob::rightFn].stable,active,now);
            if (pressed && active) chargeCommand=-1;
        }
        return;
    }
    int state=radio_state();
    bool connecting=useBle.load() && state!=RADIO_LINK;
    if (pressed && connecting && (p==knob::pos(0,0) || p==knob::pos(0,12))) {
        requestRoute(2); return;
    }
    if (state==RADIO_REPLACE) {
        if (pressed && p==knob::pos(0,13) && contacts[knob::leftFn].stable)
            requestRoute(ROUTE_REPLACE);
        return;
    }
    if (pressed && connecting && state==RADIO_WAIT && knob::slotKey(p)) {
        requestRoute(ROUTE_SLOT1+p-knob::pos(0,1)); return;
    }
    if (pressed && connecting && p==knob::pos(0,10) &&
        (state==RADIO_WAIT || state==RADIO_FAULT || state==RADIO_TIMEOUT)) {
        requestRoute(0); return;
    }
    if (pressed && !armed && contacts[knob::leftFn].stable && knob::transportKey(p)) {
        requestRoute(p-knob::pos(0,10)); return;
    }
    if (state==RADIO_PIN) {
        if (!pressed) return;
        int code=knob::base[p/knob::cols][p%knob::cols];
        if (code>=30 && code<=39 && digits<6) { pin=pin*10+(code-29)%10; digits++; }
        if (code==42 && digits) { pin/=10; digits--; }
        if (code==41) requestRoute(2);
        if (code==40 && digits==6) { radio_input(pin); pin=digits=0; }
        return;
    }
    if (p==knob::pos(0,9)) {
        auto cs=chargeState.load();
        bool active=cs==charging::trial || cs==charging::running || cs==charging::checking;
        if (chargeButton.edge(pressed,armed && keys.layer()==knob::Layer::mouse,active,now)) {
            if (pressed && active) chargeCommand=-1;
            return;
        }
    }
    if (armed) keys.event(p,pressed,now);
}
void scan(bool boot=false) {
    uint32_t now=uint32_t(esp_timer_get_time()/1000);
    ++frames;
    neutral=true;
    if (armed) keys.tick(now);
    for (int r=0;r<knob::rows;r++) {
        gpio_set_level(gpio_num_t(rowPins[r]),1);
        delayMicroseconds(30);
        for (int c=0;c<knob::cols;c++) {
            int p=knob::pos(r,c);
            if (!knob::base[r][c] && p!=knob::leftFn && p!=knob::rightFn) continue;
            bool high=gpio_get_level(gpio_num_t(colPins[c]));
            if (high) neutral=false;
            Contact& sw=contacts[p];
            if (sw.last!=high) { sw.last=high; sw.changedAt=now; }
            if (sw.stable!=high && now-sw.changedAt>=knob::debounceMs) {
                sw.stable=high;
                if (!boot) control(p,high,now);
            }
        }
        gpio_set_level(gpio_num_t(rowPins[r]),0);
    }
}
void startKeyboard(void*) {
    // Stay on the chip's native USB Serial/JTAG interface for a recovery
    // window before the application switches the PHY to TinyUSB.
    if (!power.begin()) recovery();
    power.lightPower(false);
    const auto reason=esp_reset_reason();
    if (reason==ESP_RST_PANIC || reason==ESP_RST_INT_WDT ||
        reason==ESP_RST_TASK_WDT || reason==ESP_RST_WDT) recovery();
    gpio_config_t input{};
    input.mode=GPIO_MODE_INPUT;
    input.pull_down_en=GPIO_PULLDOWN_ENABLE;
    for (int pin:colPins) input.pin_bit_mask|=1ULL<<pin;
    if (gpio_config(&input)!=ESP_OK) recovery();
    gpio_config_t drive{};
    drive.mode=GPIO_MODE_OUTPUT;
    for (int pin:rowPins) drive.pin_bit_mask|=1ULL<<pin;
    if (gpio_config(&drive)!=ESP_OK) recovery();
    for (int pin:rowPins) gpio_set_level(gpio_num_t(pin),0);

    bool slotsOK=radio_load_slot();
    bool resume=slotsOK && reason==ESP_RST_SW && resumeSlot==slotMagic+radio_slot();
    resumeSlot=0;
    uint32_t escapeMs=0;
    for (int i=0;i<(resume?90:400);i++) {
        scan(true);
        escapeMs=contacts[knob::pos(0,0)].stable ? escapeMs+10 : 0;
        if (escapeMs>=800) recovery();
        vTaskDelay(pdMS_TO_TICKS(10));
    }
    output=xQueueCreate(64,sizeof(Packet));
    displays=xQueueCreate(1,sizeof(Dashboard));
    dials=xQueueCreate(16,sizeof(int));
    transports=xQueueCreate(1,sizeof(int));
    if (!output || !displays || !dials || !transports) recovery();
    USB.productName("Knob USB development keyboard");
    USB.manufacturerName("Local prototype");
    USB.serialNumber("__MAC__");
    USB.firmwareVersion(0x0220);
    USB.PID(0x0002);
    service.begin(115200);
    service.enableReboot(true); // standard 1200-baud touch, independent of matrix
    service.setTxTimeoutMs(10);
    keyboard.begin();
    consumer.begin();
    mouse.begin();
    if (!USB.begin()) recovery();
    if (xTaskCreate(sendReports,"hid",4096,nullptr,3,nullptr)!=pdPASS) recovery();
    lightRequests=xQueueCreate(1,sizeof(LightRequest));
    if (!lightRequests || xTaskCreate(peripherals,"i2c",4096,nullptr,1,nullptr)!=pdPASS) recovery();
    if (xTaskCreate(drawPanel,"lcd",6144,nullptr,1,nullptr)!=pdPASS ||
        xTaskCreate(bluetooth,"wireless",8192,nullptr,2,nullptr)!=pdPASS) recovery();
    uint32_t quiet=uint32_t(esp_timer_get_time()/1000),fnSince=quiet,feedAt=0;
    activity=quiet;
    LightRequest last{};
    Dashboard view{},previous{};
    if (resume) requestRoute(ROUTE_LINK);
    bool usbBefore=true,online=false,wasOff=false;
    int lastRadio=RADIO_OFF;
    uint32_t radioChanged=0;
    char line[64]{}; size_t length=0;
    for (;;) {
        uint32_t now=uint32_t(esp_timer_get_time()/1000);
        bool usb=wired.load();
        if (usbBefore!=usb) {
            usbBefore=usb;
            routeRequest=usb ? 2 : 1;
            if (!usb) view.feed={};
        }
        bool offPage=switchOff.load() && usb;
        if (offPage!=wasOff) {
            wasOff=offPage;
            if (offPage) requestRoute(ROUTE_USB);
            chargeButton={};
        }
        int state=radio_state();
        if (state!=lastRadio) {
            pin=digits=0;
            lastRadio=state;
            radioChanged=now;
        }
        if (useBle.load() && radio_usb_fallback(state,usb,now-radioChanged)) requestRoute(2);
        bool ready=!offPage && (useBle.load()?state==RADIO_LINK:tud_ready());
        if (routeRequest>=0 || ready!=online) {
            if (online) { enqueue({}); point({}); }
            chargeButton.pending=false;
            armed=false;
            keys=knob::Controls(enqueue,point,requestRoute);
            pin=digits=0;
            if (routeRequest>=0) {
                unsigned selected=slot_for_route(routeRequest);
                if (selected && selected!=radio_slot()) {
                    if (stopCharging() && radio_save_slot(selected)) {
                        view.slot=selected; view.switching=true; view.sleep=false;
                        xQueueOverwrite(displays,&view);
                        vTaskDelay(pdMS_TO_TICKS(160));
                        int off=ROUTE_USB; xQueueOverwrite(transports,&off);
                        vTaskDelay(pdMS_TO_TICKS(120));
                        resumeSlot=slotMagic+selected;
                        esp_restart();
                    }
                    routeRequest=ROUTE_USB;
                } else if (selected) routeRequest=ROUTE_LINK;
                useBle=routeRequest!=2;
                xQueueOverwrite(transports,&routeRequest);
                routeRequest=-1;
                ready=false;
            }
            online=ready;
            quiet=now;
        }
        scan();
        bool gesture=offPage ? contacts[knob::rightFn].stable :
            armed && keys.layer()==knob::Layer::mouse;
        if (chargeButton.start(gesture && usb,now)) {
            int idle=0;
            chargeCommand.compare_exchange_strong(idle,1);
        }
        if (!armed) {
            if (!neutral || !ready || radio_state()==RADIO_PIN) quiet=now;
            else if (now-quiet>=100) armed=true;
        }
        if (!contacts[knob::leftFn].stable || !contacts[knob::rightFn].stable) fnSince=now;
        else if (now-fnSince>=4000) recovery();
        int dial;
        if (xQueueReceive(dials,&dial,0)==pdTRUE && armed) {
            activity=now;
            keys.engine.dial(abs(dial)==1,dial>0);
        }
        view.mouseButtons=keys.mouseButtons();
        if (now-feedAt>20000) view.feed={};
        view.layer=keys.layer(); view.wired=usb; view.battery=soc.load();
        view.radio=state; view.digits=digits; view.slot=radio_slot();
        view.offPage=offPage; view.charge=chargeState.load();
        view.checked=trialPassed.load();
        view.chargeLeft=chargeLeft.load();
        view.chargeWhy=chargeWhy.load();
        bool hostReady=usb && !useBle.load() && panelReady.load() && inputsReady.load() &&
                       tud_ready() && !tud_suspended() && service;
        approval.tick(now,hostReady);
        view.chargeCode=approval.code;
        view.chargeLimit=approval.limit;
        view.codeSeconds=approval.code ? 60-(now-approval.since)/1000 : 0;
        view.seconds=radio_seconds();
        if (usb && (state==RADIO_WAIT || state==RADIO_INIT || state==RADIO_VERIFY) && now-radioChanged<20000)
            view.seconds=20-(now-radioChanged)/1000;
        view.linked=state==RADIO_LINK && now-radioChanged<2400;
        bool pairing=state==RADIO_PIN || state==RADIO_PAIR || state==RADIO_VERIFY;
        bool waiting=state==RADIO_REPLACE || state==RADIO_WAIT || state==RADIO_TIMEOUT || state==RADIO_FAULT;
        view.dim=!usb && !pairing && now-activity>10000;
        view.sleep=(!usb && !pairing && now-activity>30000) || (usb && tud_suspended() && !useBle.load());
        if (memcmp(&view,&previous,sizeof view)) {
            xQueueOverwrite(displays,&view); previous=view;
        }
        auto lit=state==RADIO_REPLACE ? knob::Layer::replace : state==RADIO_PIN ? knob::Layer::passkey :
                 pairing ? knob::Layer::pairing : waiting ? knob::Layer::retry : keys.layer();
        LightRequest desired{(armed || pairing || waiting) && usb && tud_ready() && now-fnSince<3800,lit};
        if (desired.active!=last.active || desired.layer!=last.layer) {
            xQueueOverwrite(lightRequests,&desired); last=desired;
        }
        if (badPower.load()>=8 || (!usb && now-activity>900000)) {
            if (!stopCharging()) continue;
            view.sleep=true; xQueueOverwrite(displays,&view); vTaskDelay(pdMS_TO_TICKS(100));
            for (int p:rowPins) gpio_set_level(gpio_num_t(p),0);
            esp_deep_sleep_start();
        }
        if (diagnostics.load()==2) {
            service.println(powerSummary);
            diagnostics=0;
        }
        for (int i=0;i<64 && service.available();i++) {
            char ch=char(service.read());
            if (ch=='?') {
                length=0;
                service.printf("KnobUSB 0.2.25 scan=%lu ready=%u armed=%u wired=%u charge=%s why=%d ma=%d left=%d passed=%d pre=%d hostLimit=%u lights=%s lcd=%u inputs=%u mv=%d soc=%d radio=%d btready=%d reason=%d subs=%u slot=%u switchOff=%d feed=%d hostAuth=" CHARGE_AUTH "\n",
                  (unsigned long)frames,ready,armed,usb,charging::name(chargeState.load()),
                  chargeWhy.load(),chargeMa.load(),chargeLeft.load(),int(trialPassed.load()),preflight.load(),hostLimit.load(),lightState.load(),panelReady.load(),inputsReady.load(),
                  cell.load(),soc.load(),radio_state(),radio_ready(),radio_reason(),radio_subscriptions(),radio_slot(),int(offPage),view.feed.model[0]?view.feed.percent:-2);
            } else if (ch=='\n') {
                line[length]=0;
                // Wired recovery only. Starting pairing still requires a physical key.
                if (usb && useBle.load() && !strcmp(line,"@USB")) requestRoute(2);
                if (usb && !strcmp(line,"@CHECKPOWER") && preflight.load()==-1 &&
                    chargeState.load()==charging::off) preflight=-2;
                if (!strcmp(line,"@STOP")) { approval.cancel(); chargeCommand=-1; }
                if (hostReady) {
#ifndef KNOB_SESSION_TOKEN
                    if (!strncmp(line,"@ASK80 ",7) || !strncmp(line,"@ASK90 ",7)) {
                        unsigned target=line[4]=='9' ? charging::upperLimit : charging::defaultLimit;
                        bool allowed=!hostUsed && !chargeCommand.load() && !chargeButton.held &&
                            chargeState.load()==charging::off &&
                            (preflight.load()==-1 || (hostProbed && preflight.load()==0 && hostLimit.load()==target));
                        bool shown=allowed && approval.ask(line+7,target,now,esp_random());
                        service.printf("Confirm limit=%u\n",shown?target:0u);
                    }
                    if (!strncmp(line,"@CONFIRM ",9)) {
                        bool ok=approval.confirm(line+9,now);
                        service.printf("Approved limit=%u\n",ok?approval.limit:0u);
                    }
                    bool higher=approval.matches(line,"@PROBE90 ",charging::upperLimit);
                    bool lower=approval.matches(line,"@PROBE ",charging::defaultLimit);
                    bool begin=hostLimit.load()==charging::upperLimit ?
                        approval.matches(line,"@BEGIN90 ",charging::upperLimit) :
                        approval.matches(line,"@BEGIN ",charging::defaultLimit);
                    bool pulse=approval.pulse(line);
#else
                    bool higher=!strcmp(line,"@PROBE90 " KNOB_SESSION_TOKEN);
                    bool lower=!strcmp(line,"@PROBE " KNOB_SESSION_TOKEN);
                    bool begin=!strcmp(line,hostLimit.load()==charging::upperLimit ?
                        "@BEGIN90 " KNOB_SESSION_TOKEN : "@BEGIN " KNOB_SESSION_TOKEN);
                    bool pulse=!strcmp(line,"@PULSE " KNOB_SESSION_TOKEN);
#endif
                    if ((higher || lower) && !hostUsed &&
                        chargeState.load()==charging::off && preflight.load()==-1) {
                        hostLimit=higher ? charging::upperLimit : charging::defaultLimit;
                        hostProbed=true;
                        hostBeat=now;
                        preflight=-3;
                    }
                    if (begin && hostProbed && !hostUsed &&
                        chargeState.load()==charging::off && preflight.load()==0) {
                        int idle=0;
                        hostBeat=now;
                        if (chargeCommand.compare_exchange_strong(idle,2)) {
                            hostUsed=true;
                            approval.phase=charging::Approval::live;
                        }
                    }
                    if (hostUsed && pulse) hostBeat=now;
                }
                if (usb && !strcmp(line,"@SAMPLE") && !diagnostics.load()) diagnostics=3;
                if (usb && !strcmp(line,"@POWER") && !diagnostics.load()) diagnostics=1;
                int index=charging::traceIndex(line);
                if (usb && index>=0 && !diagnostics.load()) diagnostics=traceBase+index;
                if (view.feed.parse(line)) feedAt=now;
                if (!strcmp(line,"@TIMING")) {
                    const auto& t=keys.engine.timing();
                    service.printf("Typing wpm=%u intervals=%lu shortcuts=%lu mean_gap_ms=%u corrected=%lu corrected_gap_ms=%u\n",
                        t.wpm(),(unsigned long)t.intervals,(unsigned long)t.shortcuts,t.shortcutGap(),
                        (unsigned long)t.corrections,t.correctedGap());
                }
                // Bench test the controller without advertising or pairing.
                if (!strcmp(line,"@CHECKBLE") && !useBle.load() && !radio_ready() && radio_state()==RADIO_OFF) {
                    int test=3; xQueueOverwrite(transports,&test);
                }
                length=0;
            } else if (ch>=32 && ch<127 && length<sizeof(line)-1) line[length++]=ch;
            else length=0;
        }
        vTaskDelay(1);
    }
}
} // namespace

// Custom IDF entry avoids Arduino's default reformat of incompatible NVS.
extern "C" void app_main() {
    if (xTaskCreate(startKeyboard,"knob",8192,nullptr,2,nullptr)!=pdPASS) esp_restart();
}

#pragma once
#include "Slots.h"
#include <stdbool.h>
#ifdef __cplusplus
extern "C" {
#endif
enum RadioState { RADIO_OFF, RADIO_INIT, RADIO_WAIT, RADIO_PAIR, RADIO_PIN, RADIO_LINK, RADIO_FAULT, RADIO_VERIFY, RADIO_TIMEOUT, RADIO_REPLACE };
// HID report IDs 1 and 2 carry the keyboard and pointer respectively.
static inline bool radio_has_inputs(bool secure,unsigned mask) {
    const unsigned inputs=(1u<<1)|(1u<<2);
    return secure && (mask&inputs)==inputs;
}
static inline bool radio_usb_fallback(int state,bool wired,uint32_t elapsed) {
    if (!wired) return false;
    switch (state) {
        case RADIO_REPLACE: case RADIO_WAIT: case RADIO_VERIFY: case RADIO_INIT: return elapsed>=20000;
        case RADIO_FAULT: case RADIO_TIMEOUT: return elapsed>=3000;
        default: return false;
    }
}
bool radio_load_slot(void);
unsigned radio_slot(void);
bool radio_save_slot(unsigned slot);
void radio_route(int route);
bool radio_ready(void);
void radio_tick(int percent);
int radio_state(void);
unsigned radio_seconds(void);
int radio_reason(void);
unsigned radio_subscriptions(void);
bool radio_input(uint32_t pin);
bool radio_send(unsigned id,const void* bytes,unsigned size);
#ifdef __cplusplus
}
#endif

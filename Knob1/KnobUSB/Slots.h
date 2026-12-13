#pragma once
#include <stdint.h>
#include <stdbool.h>
#include <string.h>
#include <stdio.h>

// The first four request values are the original pair/link/USB/bench actions.
enum { ROUTE_PAIR=0, ROUTE_LINK=1, ROUTE_USB=2, ROUTE_TEST=3,
       ROUTE_SLOT1=4, ROUTE_SLOT2=5, ROUTE_SLOT3=6, ROUTE_REPLACE=7 };
static inline bool valid_slot(unsigned slot) { return slot>=1 && slot<=3; }
static inline unsigned slot_for_route(int route) {
    return route>=ROUTE_SLOT1 && route<=ROUTE_SLOT3 ? (unsigned)(route-ROUTE_SLOT1+1) : 0;
}
static inline const char *slot_name(unsigned slot) {
    return slot==2 ? "Knob.1 Layers 2" : slot==3 ? "Knob.1 Layers 3" : "Knob.1 Layers";
}
static inline void slot_address(uint8_t addr[6],const uint8_t mac[6],unsigned slot) {
    for (unsigned i=0;i<6;i++) addr[i]=mac[5-i];
    addr[5]|=0xc0;
    addr[1]^=(uint8_t)(0x58+slot); // Slot 1 keeps the original 0x59 mask.
}
static inline void slot_namespace(char out[16],const char *ns,unsigned slot) {
    unsigned hash=2166136261u;
    bool bonds=strcmp(ns,"nimble_bond")==0;
    while (*ns) hash=(hash^(uint8_t)*ns++)*16777619u;
    // Leave PHY calibration and the existing slot 1 bond exactly where they were.
    snprintf(out,16,"kn%u%08x",bonds ? 2+slot : 3,hash);
}

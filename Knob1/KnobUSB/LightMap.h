#pragma once
#include "Layout.h"

namespace knob {
// Work Louder 0.6.0 id and index tables at 0x4c1e4 / 0x4c350.
// Skip the extra ISO switch between left Shift and Z on ANSI.
constexpr int ledIndex(int p) {
    if (p<0 || p>=count) return -1;
    int row=p/cols, col=p%cols;
    if (!base[row][col] && p!=leftFn && p!=rightFn) return -1;
    if (row<4) return col*4+3-row;
    if (row==4) return 66+4*(col+(col!=0));
    return 65+4*col;
}

// Each chip has 12 rows of 16 current sinks. PG0 packs one bit per
// sink, PG1 stores a byte of PWM per sink. The second chip skips slot 0.
struct LightMask {
    uint8_t bits[2][24]{};
    constexpr void set(int led,int channel) {
        int chip=led>=64, slot=led-chip*63;
        int sink=(slot%4)*48+channel*16+slot/4;
        bits[chip][sink/8] |= uint8_t(1u<<(sink%8));
    }
};
constexpr LightMask lightMask(Layer layer) {
    LightMask mask{};
    for (int p=0;p<count;p++) {
        int led=ledIndex(p);
        if (led<0 || !litOnLayer(p,layer)) continue;
        mask.set(led,layer==Layer::emoji ? 0 : 1);
        mask.set(led,layer==Layer::numbers ? 0 : 2);
    }
    return mask;
}
} // namespace knob

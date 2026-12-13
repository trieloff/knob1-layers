#pragma once
#include "Engine.h"
#include "Slots.h"

namespace knob {
struct Dial {
    int previous=-1, movement=0;
    int sample(unsigned pins) {
        static constexpr int delta[]={0,1,-1,0, -1,0,0,1, 1,0,0,-1, 0,-1,1,0};
        int state=((pins&1)<<1)|((pins>>1)&1);
        if (previous>=0) {
            if ((previous^state)==3) movement=0;
            else movement+=delta[previous*4+state];
        }
        previous=state;
        if (state!=3) return 0;
        int result=movement>=4 ? 1 : movement<=-4 ? -1 : 0;
        movement=0;
        return result;
    }
};
struct Pointer { uint8_t buttons=0; int8_t x=0,y=0,wheel=0,pan=0; };
static_assert(sizeof(Pointer)==5);
class Controls {
    using Point=void (*)(Pointer);
    using Route=void (*)(int);
    Point send;
    Route route;
    bool leftHeld=false,mouse=false,held[count]{},claimed[count]{};
    bool exitB=false;
    uint32_t exitAt=0;
    uint8_t buttons=0;
    uint32_t moved=0,started=0;
    void stop() {
        memset(held,0,sizeof(held));
        if (buttons) { buttons=0; send({}); }
    }
    void move(uint32_t now,bool initial) {
        int dx=int(held[pos(5,13)])-held[pos(5,11)];
        int dy=int(held[pos(5,12)])-held[pos(4,12)];
        if (!dx && !dy) return;
        if (initial) started=now;
        if (!initial && now-moved<12) return;
        moved=now;
        int v=now-started<160 ? 2 : now-started<450 ? 5 : now-started<950 ? 10 : 16;
        send({buttons,int8_t(dx*v),int8_t(dy*v)});
    }
public:
    Engine engine;
    Controls(void (*keys)(const Report&),Point point,Route transport)
        :send(point),route(transport),engine(keys){}
    uint8_t mouseButtons() const { return buttons; }
    Layer layer() const { return engine.inEmoji() ? Layer::emoji : activeLayer(leftHeld,mouse); }
    void tick(uint32_t now) { engine.tick(now); move(now,false); }
    void event(int p,bool pressed,uint32_t now) {
        if (p<0 || p>=count) return;
        if (!pressed && claimed[p]) {
            claimed[p]=false;
            if (held[p] && (p==pos(4,1) || p==pos(4,2))) {
                buttons&=~(p==pos(4,1) ? 1 : 2);
                send({buttons});
            }
            if (p==emojiKey && exitB) exitAt=now;
            held[p]=false;
            return;
        }
        // Claim both edges, including FP and modifiers. If the user toggles
        // off with a second double B, swallow the tail of that gesture too.
        if (pressed && exitB) {
            exitB=false;
            if (p==emojiKey && now-exitAt<75) { claimed[p]=true; return; }
        }
        if (pressed && engine.inEmoji()) {
            claimed[p]=true;
            exitB=p==emojiKey;
            engine.emojiPress(p);
            return;
        }
        if (p==rightFn) {
            if (pressed) engine.interrupt();
            if (pressed && !leftHeld) { mouse=!mouse; stop(); }
            return;
        }
        if (p==leftFn) { leftHeld=pressed; if (pressed) stop(); }
        if (pressed && ((layer()==Layer::mouse && slotKey(p)) ||
                        ((leftHeld || mouse) && transportKey(p)))) {
            engine.interrupt();
            stop();
            claimed[p]=true;
            route(slotKey(p) ? ROUTE_SLOT1+p-pos(0,1) : p-pos(0,10));
            return;
        }
        if (pressed && layer()==Layer::mouse && pointerKey(p)) {
            engine.interrupt();
            claimed[p]=held[p]=true;
            if (p==pos(4,1) || p==pos(4,2)) {
                buttons|=p==pos(4,1) ? 1 : 2;
                send({buttons});
            } else move(now,true);
            return;
        }
        engine.event(p,pressed,now,!mouse);
    }
};
} // namespace knob

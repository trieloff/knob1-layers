#pragma once
#include <stdint.h>

// Exact MAX77972 and board configuration verified on this ANSI unit.
// Nothing here programs a battery model, NVM, voltage or charge-current target.
// The temperature source is the charger die. There is NO cell thermometer.
namespace charging {
enum State : uint8_t { off, checking, trial, running, complete, stopped, fault };
enum Reason : uint8_t { ok, port, bus, identity, profile, temperature, voltage, level,
                        input, pin, battery, current, timer, watchdog, stalled, shutdown, kick, sourceMode, limitSetting, readback };
inline const char *name(State s) {
    switch (s) {
    case checking: return "checking";
    case trial: return "trial";
    case running: return "charging";
    case complete: return "done";
    case stopped: return "stopped";
    case fault: return "fault";
    default: return "disabled";
    }
}
constexpr unsigned trialMs=30000, sessionMs=3600000;
constexpr uint16_t stock0=0x8e05, guarded0=stock0|0x10, stock2=0x4c00;
constexpr uint16_t stock3=0x0113,stock4=0x0964;
// Require Type-C current advertisement AND a matching USB_INLIM.
// Leave BC1.2/CC detection and automatic hardware current control intact.
constexpr bool typeC(uint16_t source) {
    unsigned cc=(source>>8)&3, cap=source&127;
    return (cc==2 && cap==0x3b) || (cc==3 && cap==0x77);
}
// Only USR bit 0 is defined. The factory board reads 0x005f when locked.
constexpr unsigned lockBit(uint16_t usr) { return usr&1u; }
inline int ma(uint16_t raw) { return int(int16_t(raw))*5/32; }
// F9 is claimed only in mouse mode. Stopping is immediate. Starting needs
// an uninterrupted two-second hold and a new press after any mode change.
struct Button {
    bool held=false,pending=false;
    uint32_t down=0;
    bool edge(bool pressed,bool mouse,bool busy,uint32_t now) {
        if (pressed && mouse) {
            held=true; pending=!busy; down=now; return true;
        }
        if (!pressed && held) { held=false; pending=false; return true; }
        return false;
    }
    bool start(bool mouse,uint32_t now) {
        if (!mouse) pending=false;
        if (!pending || int32_t(now-down)<2000) return false;
        pending=false; return true;
    }
};
struct Sample {
    uint16_t id,status,config,capacity,soc,cell,temp,die,amps,usbAmps,cc,cv,term;
    uint16_t cfg0,cfg2,cfg3,cfg4,cfg5,details,phase,source;
    template<class P> bool read(P &p) {
        return p.word(0x21,id) && p.word(0x00,status) && p.word(0x0c,config) &&
            p.word(0x18,capacity) && p.word(0x07,soc) && p.word(0x1a,cell) &&
            p.word(0x1b,temp) && p.word(0x34,die) && p.word(0x1c,amps) && p.word(0x51,usbAmps) &&
            p.word(0x28,cc) && p.word(0x2a,cv) && p.word(0x29,term) &&
            p.word(0xd0,cfg0) && p.word(0xd2,cfg2) && p.word(0xd3,cfg3) &&
            p.word(0xd4,cfg4) && p.word(0xd5,cfg5) && p.word(0xd6,details) &&
            p.word(0xd7,phase) && p.word(0xd8,source);
    }
    Reason check(bool armed,bool on,uint32_t elapsed,bool startedCharging=false) const {
        if (id!=0x5030 || capacity!=6000 || config!=0x2000 || (status&0x800a)) return identity;
        if (!cc || cc>0x1a40 || cv<0xb400 || cv>0xd200 || term!=0x280 ||
            cfg0!=(armed?guarded0:stock0) || (cfg2&0xfffe)!=stock2 ||
            cfg3!=stock3 || cfg4!=stock4 ||
            cfg5!=3) return profile;
        // Don't infer pack temperature from either reading.
        if (temp<15*256 || temp>=38*256 || die<15*256 || die>=38*256) return temperature;
        if (cell<43520 || cell>=52480) return voltage; // 3400 .. <4100 mV
        if (soc>=80*256) return level;
        if ((details&0xc161)!=unsigned(on?0xc160:0xc161) ||
            !typeC(source)) return input;
        if (ma(amps)<-50 || ma(amps)>(on?1150:50) || ma(usbAmps)<0 || ma(usbAmps)>(on?1300:400)) return current;
        if (!on) return (phase==0x0700 && !(details&0x1800)) ? ok : pin;
        if (phase&0x808f) return battery;
        if ((phase&0x0f00)==0x0600 || (phase&0x0f00)>=0x0900) return timer;
        unsigned cellState=(phase>>12)&7, chargerState=(phase>>8)&15;
        if (cellState==1 || cellState==2 || cellState==5 || cellState==6 || cellState==7)
            return battery;
        // A sleeping gauge takes 1.4 s per update. The board can report
        // BAT_OK + CHG_OK in buck-only mode at 1 s. Permit two updates
        // only at startup, never after charging starts or on a fault.
        bool good=(details&0x1800)==0x1800 && (cellState==3 || cellState==4);
        bool idle=good && chargerState==8 && ma(amps)>=-5 && ma(amps)<=5;
        if (!startedCharging && elapsed<3500 && idle) return ok;
        if (startedCharging || elapsed>=1000) {
            if (!good || (chargerState!=1 && chargerState!=2)) return battery;
        }
        if (elapsed>=4000 && ma(amps)<10) return stalled;
        return ok;
    }
};
template<class P> bool configuration(P &p) {
    uint16_t t,gain,v,i,cold,hot;
    return p.word(0x1c9,t) && t==0 && p.word(0x1c8,gain) && gain==0x4000 &&
           p.word(0x1cc,v) && v==0x5505 && p.word(0x1ce,i) && i==0x2288 &&
           p.word(0x1d1,cold) && cold==0x1134 && p.word(0x1d5,hot) && hot==0x1119;
}
struct Guard {
    State state=off;
    Reason reason=ok;
    uint32_t started=0,lastFeed=0,previous=0;
    // Last checked values are latched in RAM before disabling the charger.
    // Reading the chip after switching off returns the disabled state instead.
    Sample last{};
    uint32_t sampleMs=0;
    uint16_t offer=0;
    int milliamps=0;
    bool passed=false,dirty=false,startedCharging=false;
    bool active() const { return state==trial || state==running || state==checking; }
    template<class P> void finish(P &p, State result,Reason why) {
        state=result; reason=why;
        if (!dirty) return;
        // Drop the hardware pin first. A failed shutdown must never disarm the watchdog.
        if (!p.gate(false)) { state=fault; reason=shutdown; return; }
        uint16_t flags;
        if (!p.offConfirmed(flags)) {
            state=fault; reason=shutdown; return;
        }
        if (!p.setting(0xd0,stock0)) {
            state=fault; reason=shutdown; return;
        }
        dirty=false;
    }
    template<class P> Reason prepare(P &p) {
        if (!configuration(p)) return profile;
        dirty=true;
        if (!p.setting(0xd0,guarded0)) return watchdog;
        if (!p.pet()) return kick;
        Sample check{};
        if (!check.read(p) || check.check(true,false,0)!=ok || !p.gateMatches(false)) return readback;
        return ok;
    }
    // Exercise only the configuration transaction. Never raise GPB2.
    template<class P> Reason preflight(P &p,bool supplied) {
        if (state!=off || dirty || !supplied) return port;
        Sample sample{};
        if (!p.gateMatches(false) || !sample.read(p)) return bus;
        Reason r=sample.check(false,false,0);
        if (r==ok) r=prepare(p);
        finish(p,r==ok ? off : fault,r);
        return reason;
    }
    // Called on the I2C task only. The physical button is the only start request.
    template<class P> void tick(P &p,uint32_t now,bool available,bool toggle,bool cancel) {
        if (state==fault && dirty) { finish(p,fault,shutdown); return; }
        if (cancel || (active() && toggle)) {
            if (active()) finish(p,stopped,ok);
            return;
        }
        if (!active()) {
            if (!toggle || state==fault) return;
            offer=0; state=checking; reason=ok; previous=started=now;
        }
        if (!available) { finish(p,stopped,port); return; }
        if (now-previous>1000) { finish(p,fault,stalled); return; }
        previous=now;
        Sample s{};
        if (!p.gateMatches(state!=checking) || !s.read(p)) { finish(p,fault,bus); return; }
        milliamps=ma(s.amps);
        if (!offer) offer=s.source;
        if (s.source!=offer) { finish(p,fault,input); return; }
        uint32_t elapsed=now-started;
        last=s;
        sampleMs=state==checking ? 0 : elapsed;
        Reason why=s.check(state!=checking,state!=checking,elapsed,startedCharging);
        if (state!=checking && ((s.phase&0xf00)==0x100 || (s.phase&0xf00)==0x200))
            startedCharging=true;
        if (why!=ok) {
            finish(p,why==level || (why==voltage && s.cell>=52480 && s.cell<=53760) ? complete:fault,why);
            return;
        }
        if (state==checking) {
            if (elapsed<3000) return;
            Reason prepared=prepare(p);
            if (prepared!=ok) { finish(p,fault,prepared); return; }
            if (!p.gate(true)) { finish(p,fault,pin); return; }
            startedCharging=false;
            started=lastFeed=now;
            state=passed?running:trial;
            return;
        }
        if (elapsed>=(state==trial?trialMs:sessionMs)) {
            bool tested=state==trial;
            finish(p,complete,ok);
            if (tested && state==complete) passed=true;
            return;
        }
        if (now-lastFeed>=10000) {
            if (!configuration(p) || !p.pet()) { finish(p,fault,watchdog); return; }
            lastFeed=now;
        }
    }
};
} // namespace charging

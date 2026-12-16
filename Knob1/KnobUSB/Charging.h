#pragma once
#include <stdint.h>

// Exact MAX77972 and board configuration verified on this ANSI unit.
// A supervised USB session requests a lower volatile voltage while inhibited.
// No changes to the battery model, NVM, input limits or charge current.
// The selected temperature source is the charger die. Cell temperature is unknown.
namespace charging {
enum State : uint8_t { off, checking, trial, running, complete, stopped, fault };
enum Reason : uint8_t { ok, port, bus, identity, profile, temperature, voltage, level,
                        input, pin, battery, current, timer, watchdog, lowCurrent, shutdown, kick, sourceMode, limitSetting, readback,
                        sampleTimeout, taper };
static_assert(lowCurrent==14 && sampleTimeout==20 && taper==21);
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
constexpr unsigned defaultLimit=80, upperLimit=90;
// MAX77972 p.156 nVChgCfg1 bits 11:4 set the room-temperature voltage.
// Change just those bits in RAM. The chip generates ChargingVoltage (0x2a).
constexpr uint16_t stockProfile=0x5505, sessionProfile=0x5415;
constexpr uint16_t stockCV=0xd200, sessionCV=0xca80;
static_assert((stockProfile&0xf00f)==(sessionProfile&0xf00f));
static_assert(3400+((sessionProfile>>4)&255)*10==4050 && sessionCV*5/64==4050);
static_assert(sessionCV<52480 && sessionCV<stockCV);
constexpr uint32_t heartbeatMs=8000;
constexpr bool fresh(uint32_t now,uint32_t last) { return now-last < heartbeatMs; }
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
    uint16_t id,status,config,capacity,soc,cell,temp,die,amps,avgAmps,usbAmps,cc,cv,term,prot,fprot;
    uint16_t cfg0,cfg2,cfg3,cfg4,cfg5,details,phase,source;
    template<class P> bool read(P &p) {
        return p.word(0x21,id) && p.word(0x00,status) && p.word(0x0c,config) &&
            p.word(0x18,capacity) && p.word(0x07,soc) && p.word(0x1a,cell) &&
            p.word(0x1b,temp) && p.word(0x34,die) && p.word(0x1c,amps) && p.word(0x1d,avgAmps) &&
            p.word(0x51,usbAmps) && p.word(0x28,cc) && p.word(0x2a,cv) && p.word(0x29,term) &&
            p.word(0x3a,prot) && p.word(0x3e,fprot) &&
            p.word(0xd0,cfg0) && p.word(0xd2,cfg2) && p.word(0xd3,cfg3) &&
            p.word(0xd4,cfg4) && p.word(0xd5,cfg5) && p.word(0xd6,details) &&
            p.word(0xd7,phase) && p.word(0xd8,source);
    }
    Reason check(bool armed,bool on,uint32_t elapsed,bool startedCharging=false,
                 unsigned limit=defaultLimit) const {
        if (id!=0x5030 || capacity!=6000 || config!=0x2000 || (status&0x800a)) return identity;
        if (!cc || cc>0x1a40 || cv<0xb400 || cv>0xd200 || term!=0x280 ||
            cfg0!=(armed?guarded0:stock0) || (cfg2&0xfffe)!=stock2 ||
            cfg3!=stock3 || cfg4!=stock4 ||
            cfg5!=3) return profile;
        // Don't infer pack temperature from either reading.
        // MAX77972 p.97. Respect either temperature stop flag even when the
        // die reading is in range. Full also prevents starting or continuing.
        if ((prot&0x5000) || temp<15*256 || temp>=38*256 || die<15*256 || die>=38*256)
            return temperature;
        if (cell<43520 || cell>=52480) return voltage; // 3400 .. <4100 mV
        if ((prot&0x2000) || (limit!=defaultLimit && limit!=upperLimit) || soc>=limit*256) return level;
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
        return ok;
    }
    // MAX77972 pp. 26, 100, 138. Stop at the start of taper termination,
    // without waiting for the hardware top-off timer. Compare raw positive
    // currents with IChgTerm (0x280 = 100 mA), including the gauge average.
    // Require final step, no discharge, room zone and CV near the verified
    // reduced target. A 20 mV window is a conservative software condition.
    bool atTaper() const {
        return (phase&0x0f00)==0x0200 && ((fprot>>7)&7)==4 && !(fprot&0x27) &&
               cv==sessionCV && cell<=cv && cv-cell<=256 &&
               amps>0 && amps<term && avgAmps>0 && avgAmps<term;
    }
};
// Owned solely by the peripheral task. Each record is one complete poll.
// Once the guard stops, no more samples are appended, even during shutdown
// retries. Keep the inhibited check separate from the enabled time base.
struct History {
    struct Point { uint32_t ms; Sample sample; };
    static constexpr unsigned capacity=64;
    Point points[capacity]{};
    unsigned next=0,count=0,id=0;
    bool enabled=false;
    void reset(bool on) {
        next=count=0;
        enabled=on;
        ++id;
    }
    void record(uint32_t ms,const Sample &s) {
        points[next]={ms,s};
        next=(next+1)%capacity;
        if (count<capacity) ++count;
    }
    const Point *get(unsigned index) const {
        return index<count ? &points[(next+capacity-count+index)%capacity] : nullptr;
    }
};
template<class P> bool configuration(P &p,bool reduced=false) {
    uint16_t t,gain,v,i,cold,hot;
    return p.word(0x1c9,t) && t==0 && p.word(0x1c8,gain) && gain==0x4000 &&
           p.word(0x1cc,v) && v==(reduced?sessionProfile:stockProfile) && p.word(0x1ce,i) && i==0x2288 &&
           p.word(0x1d1,cold) && cold==0x1134 && p.word(0x1d5,hot) && hot==0x1119;
}
struct Guard {
    State state=off;
    Reason reason=ok;
    uint32_t started=0,lastFeed=0,previous=0;
    // Last checked values are latched in RAM before disabling the charger.
    // Reading the chip after switching off returns the disabled state instead.
    Sample last{};
    History history;
    uint32_t sampleMs=0;
    uint16_t offer=0;
    int milliamps=0;
    bool passed=false,dirty=false,startedCharging=false;
    bool supervised=false,restoreCV=false,probeOnly=false,applied=false;
    unsigned limit=defaultLimit;
    uint32_t stableSince=0;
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
        // Never restore a higher regulation voltage with charging enabled.
        if (restoreCV) {
            if (!p.setting(0x1cc,stockProfile)) { state=fault; reason=shutdown; return; }
            restoreCV=false;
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
        if (supervised) {
            uint16_t prior;
            if (!p.word(0x2a,prior) || prior!=stockCV) return profile;
            restoreCV=true;
            if (!p.setting(0x1cc,sessionProfile)) return readback;
        }
        Sample check{};
        if (!check.read(p) || check.check(true,false,0,false,limit)!=ok || !p.gateMatches(false)) return readback;
        if (supervised) {
            if (!configuration(p,true) || (check.cv!=stockCV && check.cv!=sessionCV)) return readback;
            applied=check.cv==sessionCV;
        }
        return ok;
    }
    // Exercise only the configuration transaction. Never raise GPB2.
    template<class P> Reason preflight(P &p,bool supplied) {
        if (state!=off || dirty || !supplied) return port;
        Sample sample{};
        if (!p.gateMatches(false) || !sample.read(p)) return bus;
        supervised=false;
        limit=defaultLimit;
        Reason r=sample.check(false,false,0);
        if (r==ok) r=prepare(p);
        finish(p,r==ok ? off : fault,r);
        return reason;
    }
    // Called on the I2C task only. A host start is a one-shot edge. Heartbeats
    // sustain a live session but can never start or restart one.
    template<class P> void tick(P &p,uint32_t now,bool available,bool toggle,bool cancel,
                                 bool hostStart=false,bool present=false,bool probe=false,
                                 unsigned requestedLimit=defaultLimit) {
        if (state==fault && dirty) { finish(p,fault,shutdown); return; }
        if (cancel || (active() && (toggle || hostStart || (supervised && !present)))) {
            if (active()) finish(p,stopped,ok);
            return;
        }
        if (!active()) {
            if ((!toggle && !hostStart) || state==fault) return;
            if (hostStart && (!present || toggle || state!=off)) return;
            supervised=hostStart;
            // Latch the requested ceiling only on a host start. A button
            // session always uses 80%, including after a higher USB probe.
            limit=hostStart ? requestedLimit : defaultLimit;
            probeOnly=hostStart && probe;
            applied=false;
            history.reset(false);
            last={}; sampleMs=0; milliamps=0;
            stableSince=now;
            offer=0; state=checking; reason=ok; previous=started=now;
        }
        if (!available) { finish(p,stopped,port); return; }
        if (now-previous>1000) { finish(p,fault,sampleTimeout); return; }
        previous=now;
        Sample s{};
        if (!p.gateMatches(state!=checking) || !s.read(p)) { finish(p,fault,bus); return; }
        milliamps=ma(s.amps);
        uint32_t elapsed=now-started;
        last=s;
        sampleMs=state==checking ? 0 : elapsed;
        history.record(elapsed,s);
        if (!offer) offer=s.source;
        if (s.source!=offer) { finish(p,fault,input); return; }
        Reason why=s.check(dirty,state!=checking,elapsed,startedCharging,limit);
        if (supervised && why==ok) {
            if (!dirty) {
                if (s.cv!=stockCV) why=readback;
            } else if (!configuration(p,true)) {
                why=profile;
            } else if (applied) {
                if (s.cv!=sessionCV) why=readback;
            } else if (state==checking && s.cv==sessionCV) {
                applied=true;
                stableSince=now;
            } else if (state!=checking || s.cv!=stockCV || elapsed>=2500) {
                why=readback;
            }
        }
        if (state!=checking && ((s.phase&0xf00)==0x100 || (s.phase&0xf00)==0x200))
            startedCharging=true;
        if (why!=ok) {
            finish(p,why==level || (why==voltage && s.cell>=52480 && s.cell<=53760) ? complete:fault,why);
            return;
        }
        // Never extend a session through a low reading. Either stop here
        // with corroborated taper evidence or keep the original fault latch.
        if (supervised && state==running && passed && s.atTaper()) {
            finish(p,complete,taper);
            return;
        }
        if (state!=checking && elapsed>=4000 && milliamps<10) {
            finish(p,fault,lowCurrent);
            return;
        }
        if (state==checking) {
            // Watch the reduced target for three seconds with GPB2 low so
            // an autonomous register refresh can veto the start.
            if (!dirty && (supervised || elapsed>=3000)) {
                Reason prepared=prepare(p);
                if (prepared!=ok) { finish(p,fault,prepared); return; }
            }
            if (elapsed<3000 || (supervised && (!applied || now-stableSince<3000))) return;
            if (probeOnly) { finish(p,off,ok); return; }
            if (!dirty || !p.gate(true)) { finish(p,fault,pin); return; }
            history.reset(true);
            startedCharging=false;
            started=lastFeed=now;
            state=passed && !supervised ? running:trial;
            return;
        }
        if (state==trial && supervised && elapsed>=trialMs) {
            if (!startedCharging || milliamps<10) { finish(p,fault,lowCurrent); return; }
            // Keep the original deadline and watchdog cadence. No gate cycling.
            passed=true;
            state=running;
        }
        if (elapsed>=(state==trial?trialMs:sessionMs)) {
            bool tested=state==trial;
            finish(p,complete,ok);
            if (tested && state==complete) passed=true;
            return;
        }
        if (now-lastFeed>=10000) {
            if (!configuration(p,supervised) || !p.pet()) { finish(p,fault,watchdog); return; }
            lastFeed=now;
        }
    }
};
} // namespace charging

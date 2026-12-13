#include "../KnobUSB/Charging.h"
#include <cassert>
#include <cstdio>
#include <initializer_list>
using namespace charging;
struct Sim {
    // Measured with GPB2 low. Nothing in this simulator accesses hardware.
    uint16_t regs[512]{};
    bool high=false,offline=false,noDrop=false,missing=false,noPet=false;
    int badWrite=0,pets=0,starts=0;
    Sim() {
        regs[0x21]=0x5030; regs[0xc]=0x2000; regs[0x18]=6000; regs[7]=0x1058;
        regs[0x1a]=0xbade; regs[0x1b]=regs[0x34]=0x192f; regs[0x51]=0x192;
        regs[0x28]=0x1a40; regs[0x29]=0x280; regs[0x2a]=0xd200;
        regs[0xd0]=0x8e05; regs[0xd2]=0x4c00; regs[0xd3]=0x113; regs[0xd4]=0x964;
        regs[0xd5]=3; regs[0xd6]=0xc161; regs[0xd7]=0x700; regs[0xd8]=0x223b;
        regs[0x1c8]=0x4000; regs[0x1cc]=0x5505; regs[0x1ce]=0x2288;
        regs[0x1d1]=0x1134; regs[0x1d5]=0x1119;
    }
    bool word(unsigned r,uint16_t &out) { if (offline) return false; out=regs[r]; return true; }
    bool setting(int r,uint16_t v) {
        assert(!high && (r==0xd0));
        if (offline || badWrite==r) return false;
        regs[r]=v; return true;
    }
    bool pet() { ++pets; return !noPet && regs[0xd0]==guarded0; }
    bool gateMatches(bool want) { return high==want && !missing; }
    bool offConfirmed(uint16_t &flags) { return word(0xd6,flags) && (flags&1); }
    bool gate(bool on) {
        if (offline || (!on && noDrop)) return false;
        if (on) {
            assert(regs[0xd0]==guarded0 && regs[0xd3]==stock3 && regs[0xd4]==stock4 && pets>0);
            ++starts;
        }
        regs[0xd6]=on?0xd960:0xc161; regs[0xd7]=on?0x3100:0x700;
        regs[0x1c]=on?1536:0; regs[0x51]=on?1920:0x192;
        high=on; return true;
    }
};
static void start(Guard &g,Sim &s,uint32_t t=0) {
    for (unsigned i=0;i<=3000;i+=250) g.tick(s,t+i,true,!i,false);
}
int main() {
    assert(lockBit(0x005f)==1 && lockBit(0x005e)==0);
    assert(typeC(0x223b) && typeC(0x2377));
    for (unsigned source:{0x2113,0x203b,0x2177,0x2213,0x233b,0x2277,0xffff}) {
        Sim p; Guard a; p.regs[0xd8]=source; start(a,p);
        assert(a.state==fault && !p.high && p.starts==0);
    }
    {
        Sim p; Guard a; start(a,p);
        p.regs[0x1c]=0x1a9c; p.regs[0x51]=0x19b0;
        a.tick(p,3500,true,false,false);
        assert(a.state==trial && a.milliamps==1064);
        p.regs[0xd8]=0x2113; a.tick(p,3750,true,false,false);
        assert(!p.high && a.state==fault && a.reason==input);
    }
    // Replay sample points from the supervised USB-C trial. The switch
    // returned to ON during the trial, with the same USB source throughout.
    {
        Sim p; Guard g; start(g,p);
        struct Reading { unsigned ms; uint16_t phase,cell,die,battery,usb; };
        const Reading points[]={
            {0,0x4800,0xbad7,0x18e5,0,0x01da},
            // The first current reading was 1086 mA. Approximate the other
            // fields here using the nearest sampled charging registers.
            {500,0x3100,0xc7d6,0x1e28,0x1b27,0x18ed},
            {5000,0x3100,0xc7d6,0x1e28,0x1ac5,0x18ed},
            {11000,0x3100,0xc810,0x1f4b,0x1ab4,0x1937},
            {18000,0x3100,0xc842,0x1fc8,0x1a95,0x1906},
            {24000,0x3100,0xc875,0x203a,0x1aec,0x18fe},
            {30000,0x3100,0xc898,0x2066,0x1a1b,0x1921},
        };
        unsigned index=0;
        for (unsigned ms=250;ms<=trialMs;ms+=250) {
            if (index+1<sizeof(points)/sizeof(*points) && ms>=points[index+1].ms) ++index;
            auto &r=points[index];
            p.regs[0xd6]=0xdd60; p.regs[0xd7]=r.phase; p.regs[0x1a]=r.cell;
            p.regs[0x1b]=p.regs[0x34]=r.die; p.regs[0x1c]=r.battery; p.regs[0x51]=r.usb;
            g.tick(p,3000+ms,true,false,false);
            assert((ms<trialMs)==p.high);
        }
        assert(g.passed && g.state==complete && g.reason==ok && g.sampleMs==30000);
        assert(g.milliamps==1044 && p.regs[0x1c]==0 && !g.dirty && p.regs[0xd0]==stock0);
    }
    Button b;
    assert(!b.edge(true,false,false,1));
    assert(b.edge(true,true,false,42));
    assert(!b.start(true,41) && !b.start(true,2041) && b.start(true,2042) && !b.start(true,2043));
    assert(b.edge(false,false,false,2050));
    b.edge(true,true,false,2500); assert(!b.start(false,2600) && !b.start(true,5000));
    b.edge(true,true,true,6000); assert(!b.start(true,8500));
    Sim s; Guard g;
    {
        Sim bench; Guard dry;
        assert(dry.preflight(bench,false)==port && !bench.pets && !bench.starts);
        assert(dry.preflight(bench,true)==ok && !bench.high && bench.starts==0);
        assert(!dry.dirty && bench.regs[0xd0]==stock0 && bench.regs[0xd3]==stock3 &&
               bench.regs[0xd4]==stock4 && !dry.passed);
    }
    for (int i=0;i<100;i++) g.tick(s,i*250,true,false,false);
    assert(!s.high && s.pets==0);
    uint32_t base=0xfffff000u;
    start(g,s,base);
    assert(s.high && g.state==trial && !g.passed);
    for (unsigned i=3250;i<=33000;i+=250) g.tick(s,base+i,true,false,false);
    assert(g.passed && g.state==complete && !s.high && s.pets==3);
    assert(s.regs[0xd0]==stock0 && s.regs[0xd3]==stock3 && s.regs[0xd4]==stock4);
    start(g,s); assert(s.high && g.state==running);
    for (unsigned i=3250;i<=3000+sessionMs;i+=250) g.tick(s,i,true,false,false);
    assert(!s.high && g.state==complete);
    for (auto r:{0x21,0x0c,0x18,0x1a,0x1b,0x34,0x28,0x29,0x2a,0xd0,0xd2,0xd3,0xd4,0xd5,0xd6,0xd7,0xd8,0x1c8,0x1cc,0x1ce,0x1d1,0x1d5}) {
        Guard a; Sim p; p.regs[r]=0; start(a,p);
        assert(!p.high && p.starts==0);
    }
    for (int r:{0xd0}) {
        Sim p; Guard a; p.badWrite=r; start(a,p); assert(!p.high && p.starts==0);
    }
    for (bool wake:{false,true}) {
        Guard a; Sim p; start(a,p);
        p.regs[0xd6]=0xdd60; p.regs[0xd7]=0x4800; p.regs[0x1c]=0;
        for (unsigned t=3250;t<6500;t+=250) a.tick(p,t,true,false,false);
        assert(a.state==trial && p.high && !a.passed);
        if (wake) { p.regs[0xd7]=0x4100; p.regs[0x1c]=1300; }
        a.tick(p,6500,true,false,false);
        if (wake) {
            assert(a.state==trial && a.startedCharging);
            p.regs[0xd7]=0x4800; p.regs[0x1c]=0;
            a.tick(p,6750,true,false,false);
        }
        assert(!p.high && a.state==fault && a.reason==battery);
    }
    for (unsigned i=0;i<21;i++) {
        Guard a; Sim p; start(a,p); assert(p.high);
        switch (i) {
        case 0:p.offline=true;break;
        case 1:p.regs[0x1b]=38*256;break;
        case 2:p.regs[0x1a]=52480;break;
        case 3:p.regs[0x51]=8500;break;
        case 4:p.regs[0x1c]=8000;break;
        case 5:p.regs[0xd6]=0;break;
        case 6:p.regs[0xd7]=0x3600;break;
        case 7:p.regs[0xd7]=0x5100;break;
        case 8:p.regs[0xd3]=0x10b;break;
        case 9:p.missing=true;break;
        case 10:p.regs[0xd7]=0xb100;break;
        case 11:p.noPet=true;break;
        case 12:p.regs[0x1c]=0;break;
        case 13:p.regs[7]=80*256;break;
        case 14:p.regs[0x34]=14*256;break;
        case 15:p.regs[0x1c]=0xfd00;break;
        case 16:p.noDrop=true; break;
        }
        for (unsigned t=i==20?4500:3250;t<14000;t+=250)
            a.tick(p,t,i!=17,i==18 && t==3250,i==19 || i==16);
        if (i==7) assert(a.last.phase==0x5100 && a.sampleMs==250 && p.regs[0xd7]==0x0700);
        if (!i || i==16) {
            assert(a.dirty && a.state==fault && p.pets==1 && p.regs[0xd0]==guarded0);
            p.offline=p.noDrop=false; a.tick(p,14000,true,false,false);
        }
        assert(!a.active() && !p.high && !a.passed && !a.dirty);
    }
    std::puts("PASS: physical hold, 30 s trial, 60 min session, rollover, shutdown, watchdog and 21 interruptions");
}

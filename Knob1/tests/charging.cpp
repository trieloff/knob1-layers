#include "../KnobUSB/ChargeTrace.h"
#include <cassert>
#include <cstdio>
#include <initializer_list>
using namespace charging;
struct Sim {
    // Measured with GPB2 low. Nothing in this simulator accesses hardware.
    uint16_t regs[512]{};
    bool high=false,offline=false,noDrop=false,missing=false,noPet=false;
    int badWrite=0,badRead=-1,pets=0,starts=0;
    Sim() {
        regs[0x21]=0x5030; regs[0xc]=0x2000; regs[0x18]=6000; regs[7]=0x1058;
        regs[0x1a]=0xbade; regs[0x1b]=regs[0x34]=0x192f; regs[0x51]=0x192;
        regs[0x28]=0x1a40; regs[0x29]=0x280; regs[0x2a]=0xd200;
        regs[0xd0]=0x8e05; regs[0xd2]=0x4c00; regs[0xd3]=0x113; regs[0xd4]=0x964;
        regs[0xd5]=3; regs[0xd6]=0xc161; regs[0xd7]=0x700; regs[0xd8]=0x223b;
        regs[0x1c8]=0x4000; regs[0x1cc]=0x5505; regs[0x1ce]=0x2288;
        regs[0x1d1]=0x1134; regs[0x1d5]=0x1119;
    }
    bool word(unsigned r,uint16_t &out) { if (offline || int(r)==badRead) return false; out=regs[r]; return true; }
    bool setting(int r,uint16_t v) {
        assert(!high && (r==0xd0 || (r==0x1cc && (v==sessionProfile || v==stockProfile))));
        if (offline || badWrite==r) return false;
        regs[r]=v;
        if (r==0x1cc) regs[0x2a]=v==sessionProfile ? sessionCV : stockCV;
        return true;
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
    // Trace reads are fixed, bounded and only allowed after clean shutdown.
    assert(traceIndex("@TRACE 00")==0 && traceIndex("@TRACE 63")==63);
    for (auto line:{"","@TRACE","@TRACE -1","@TRACE 64","@TRACE 0","@TRACE 000","@TRACE 00 "})
        assert(traceIndex(line)==-1);
    {
        Sim p; Guard a; char buf[448];
        formatTrace(buf,sizeof(buf),a,0);
        assert(!strcmp(buf,"Trace id=0 count=0 index=0 enabled=0"));
        a.tick(p,0,true,false,false,true,true,true);
        formatTrace(buf,sizeof(buf),a,0);
        assert(!strcmp(buf,"Trace busy=1"));
        for (unsigned i=250;i<=3000;i+=250) a.tick(p,i,true,false,false,false,true);
        assert(a.state==off && !a.history.enabled && a.history.count==13 && !a.history.get(13));
        formatTrace(buf,sizeof(buf),a,12);
        assert(strstr(buf,"id=1 count=13 index=12 enabled=0 ms=3000 ") && strstr(buf," prot=0000"));
        start(a,p,0xfffff000u);
        assert(a.history.enabled && a.history.count==0);
        for (unsigned i=1;i<=trialMs/250;++i) {
            p.regs[0x1d]=i;
            a.tick(p,0xfffff000u+3000+250*i,true,false,false);
        }
        assert(a.state==complete && a.history.count==64 && a.history.id==3);
        for (unsigned i=0;i<64;++i) {
            const auto *r=a.history.get(i);
            assert(r && r->ms==(i+57)*250 && r->sample.avgAmps==i+57);
        }
        assert(!a.history.get(64));
        formatTrace(buf,sizeof(buf),a,63);
        assert(strstr(buf,"count=64 index=63 enabled=1 ms=30000 ") && strstr(buf," avg=0078 "));
        formatTrace(buf,20,a,63);
        assert(!strcmp(buf,"Error truncated"));
        a.dirty=true;
        formatTrace(buf,sizeof(buf),a,63);
        assert(!strcmp(buf,"Trace busy=1"));
    }
    // Missing protection reads never fabricate a clear snapshot. Each hot or
    // cold bit vetoes charging even with nominal die temperature.
    for (int flags:{0x4000,0x1000,0x5000,0x2000,-1}) {
        for (bool on:{false,true}) {
            Sim p; Guard a;
            if (on) {
                start(a,p);
                a.tick(p,3250,true,false,false);
            }
            if (flags<0) p.badRead=0x3a;
            else p.regs[0x3a]=flags;
            a.tick(p,on?3500:0,true,!on,false);
            assert(!p.high && !a.dirty && p.starts==int(on));
            assert(a.reason==(flags<0?bus:flags==0x2000?level:temperature));
            assert(a.state==(flags==0x2000?complete:fault));
            unsigned n=a.history.count;
            assert(n==unsigned(on)+unsigned(flags>=0));
            if (flags>=0) assert(a.history.get(n-1)->sample.prot==flags);
            if (on && flags<0) assert(a.history.get(0)->ms==250);
            a.tick(p,4000,true,false,true);
            assert(a.history.count==n);
        }
    }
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
        assert(a.history.count==2 && a.history.get(1)->sample.source==0x2113);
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
    // A Mac request uses a lower regulation voltage. It never sets an input
    // current, changes a persistent setting or starts on a heartbeat alone.
    assert(fresh(7000,0xfffffff0u));
    assert(!fresh(8000,0xfffffff0u));
    {
        Sim p; Guard a;
        a.tick(p,0,true,false,false,true,true);
        assert(a.state==checking && !p.high && p.regs[0x2a]==sessionCV);
        p.regs[0x2a]=stockCV;
        a.tick(p,250,true,false,false,false,true);
        assert(a.state==fault && a.reason==readback && !p.high && !p.starts && !a.dirty);
    }
    for (int how=0;how<5;++how) {
        Sim p; Guard a;
        a.tick(p,0,true,false,false,true,true,true);
        a.applied=false;
        p.regs[0x2a]=stockCV;
        for (unsigned t=250;t<=5000 && a.active();t+=250) {
            if (how==0 && t==1500) p.regs[0x2a]=sessionCV;
            if (how==1 && t==250) p.regs[0x1cc]=stockProfile;
            a.tick(p,t,true,false,how==2,false,how!=3);
            assert(p.starts==0 && !p.high);
            if (how==0 && t<4500) assert(a.state==checking);
        }
        assert(!a.active() && !a.dirty && p.regs[0x1cc]==stockProfile);
        if (!how) assert(a.state==off && a.reason==ok);
        if (how==1) assert(a.state==fault && a.reason==profile);
        if (how==2 || how==3) assert(a.state==stopped);
        if (how==4) assert(a.state==fault && a.reason==readback);
    }
    for (int test=0;test<=8;++test) {
        Sim p; Guard a;
        if (test==1) p.badWrite=0x1cc;
        for (unsigned ms=0;ms<=3000;ms+=250) a.tick(p,ms,true,false,false,ms==0,true,ms==0);
        int result=a.reason;
        assert(p.starts==0 && !p.high);
        if (test==1) {
            assert(result!=ok && a.state==fault);
            p.badWrite=0;
            a.tick(p,0,true,false,false);
            assert(!a.dirty && p.regs[0xd0]==stock0 && p.regs[0x2a]==stockCV);
            continue;
        }
        assert(result==ok && p.regs[0x2a]==stockCV && p.regs[0xd0]==stock0);
        a.tick(p,0,true,false,false,false,true);
        a.tick(p,100,true,false,false,true,false);
        assert(a.state==off);
        for (unsigned t=250;t<=3250;t+=250)
            a.tick(p,t,true,false,false,t==250,test!=2 || t<2250);
        if (test==2) {
            assert(a.state==stopped && p.starts==0 && !p.high && !a.dirty && p.regs[0x2a]==stockCV);
            continue;
        }
        assert(a.state==trial && p.high && p.regs[0x2a]==sessionCV);
        for (unsigned elapsed=250;elapsed<=sessionMs;elapsed+=250) {
            if (test==3 && elapsed==2000) p.regs[0x2a]=stockCV;
            if (test==4 && elapsed==11000) p.regs[0x1a]=52480;
            if (test==5 && elapsed==40000) p.regs[7]=80*256;
            a.tick(p,3250+elapsed,test!=6 || elapsed<30500,false,
                   test==7 && elapsed==13000,false,test!=8 || elapsed<41000);
            if (!a.active()) break;
            assert(a.state==(elapsed<trialMs ? trial : running));
            assert(a.passed==(elapsed>=trialMs) && p.starts==1 && p.high);
        }
        assert(!p.high && p.starts==1 && !a.dirty && p.regs[0x2a]==stockCV && p.regs[0xd0]==stock0);
        if (test==0) assert(a.state==complete && a.sampleMs==sessionMs);
        if (test==3) assert(a.state==fault && a.reason==readback);
        if (test==4) assert(a.state==complete && a.reason==voltage);
        if (test==5) assert(a.state==complete && a.reason==level);
        if (test>=6) assert(a.state==stopped);
        a.tick(p,4000000,true,false,false,false,true);
        a.tick(p,4000250,true,false,false,true,true);
        assert(!a.active() && !p.high && p.starts==1);
    }
    // At 85%, only an explicit 90% USB probe and matching start can pass.
    for (unsigned requested:{80u,90u,91u}) {
        Sim p; Guard a; p.regs[7]=85*256;
        for (unsigned t=0;t<=3000;t+=250)
            a.tick(p,t,true,false,false,t==0,true,true,requested);
        assert(!p.high && !p.starts && !a.dirty);
        if (requested!=90) {
            assert(a.reason==level && a.state==complete);
            continue;
        }
        assert(a.state==off && a.reason==ok);
        for (unsigned t=3250;t<=6250;t+=250)
            a.tick(p,t,true,false,false,t==3250,true,false,requested);
        assert(a.state==trial && p.high && p.regs[0x2a]==sessionCV);
        p.regs[7]=90*256-1;
        a.tick(p,6500,true,false,false,false,true);
        assert(a.state==trial && p.high);
        p.regs[7]=90*256;
        a.tick(p,6750,true,false,false,false,true);
        assert(a.state==complete && a.reason==level && !p.high && p.starts==1);
        assert(!a.dirty && p.regs[0x2a]==stockCV && p.regs[0xd0]==stock0);
        p.regs[7]=80*256;
        a.tick(p,7000,true,true,false,false,true,false,90);
        assert(a.reason==level && a.limit==80 && p.starts==1 && !p.high);
    }
    for (bool highVoltage:{false,true}) {
        Sim p; Guard a; p.regs[7]=82*256;
        for (unsigned t=0;t<=3000;t+=250)
            a.tick(p,t,true,false,false,t==0,true,false,90);
        assert(p.high && a.state==trial);
        if (highVoltage) p.regs[0x1a]=52480;
        for (unsigned t=250;t<=sessionMs && a.active();t+=250)
            a.tick(p,3000+t,true,false,false,false,true);
        assert(a.state==complete && !p.high && !a.dirty && p.starts==1);
        assert(a.reason==(highVoltage?voltage:ok) && a.sampleMs==(highVoltage?250:sessionMs));
    }
    // Replay the 84% stop. The original trace lacked AvgCurrent and FProtStat.
    // A replay with only those recorded fields must still fail closed.
    {
        Sim p; Guard a; p.regs[7]=83*256;
        for (unsigned t=0;t<=3000;t+=250)
            a.tick(p,t,true,false,false,t==0,true,false,90);
        assert(p.high && a.state==trial);
        for (unsigned t=250;t<=1227750;t+=250)
            a.tick(p,3000+t,true,false,false,false,true);
        assert(a.state==running && a.passed);
        p.regs[7]=84*256; p.regs[0x1a]=0xca06;
        p.regs[0x1b]=p.regs[0x34]=0x19da;
        p.regs[0xd6]=0xdd60; p.regs[0xd7]=0x3200;
        p.regs[0x1c]=0x003c; p.regs[0x51]=0x045a;
        a.tick(p,3000+1227826,true,false,false,false,true);
        assert(a.state==fault && a.reason==lowCurrent && a.milliamps==9);
        assert(!p.high && !a.dirty && p.regs[0x2a]==stockCV && p.regs[0xd0]==stock0);
        assert(a.last.amps==0x003c && a.last.phase==0x3200 && p.regs[0x1c]==0);
        a.tick(p,3000+1228076,true,false,false,true,true,false,90);
        assert(a.state==fault && !p.high && p.starts==1);
    }
    // 0.2.22 captured both current registers at 84.25%. Replay the stop,
    // then vary only the average to isolate the top-off boundary.
    for (unsigned average:{0x02b1u,0x0280u,0x027fu}) {
        Sim p; Guard a; p.regs[7]=0x53f8;
        for (unsigned t=0;t<=3000;t+=250)
            a.tick(p,t,true,false,false,t==0,true,false,90);
        assert(a.state==trial && p.high);
        p.regs[0xd6]=0xdd60; p.regs[0xd7]=0x3200; p.regs[0x3e]=0x0600;
        p.regs[0x1a]=0xca00;
        p.regs[0x1c]=p.regs[0x1d]=723; // Last logged pair, 112.97 mA
        for (unsigned t=250;t<=413000;t+=250)
            a.tick(p,3000+t,true,false,false,false,true);
        assert(a.state==running && a.passed);
        p.regs[7]=0x5440; p.regs[0x1a]=0xc9fe;
        p.regs[0x1b]=p.regs[0x34]=0x1bce; p.regs[0x51]=0x0405;
        p.regs[0x1c]=0x0029; p.regs[0x1d]=average;
        a.tick(p,3000+413275,true,false,false,false,true);
        assert(a.sampleMs==413275 && a.last.amps==0x0029 && a.last.avgAmps==average);
        assert(a.history.count==64 && a.history.get(62)->ms==413000);
        assert(a.history.get(63)->ms==413275 && a.history.get(63)->sample.amps==0x0029);
        assert(a.history.get(63)->sample.avgAmps==average && a.history.get(63)->sample.details==0xdd60);
        assert(a.last.term==0x0280 && a.last.fprot==0x0600 && a.last.cv==sessionCV);
        if (average>=0x0280) assert(a.state==fault && a.reason==lowCurrent);
        else assert(a.state==complete && a.reason==taper);
        assert(!a.dirty && !p.high && p.regs[0x1c]==0);
        assert(p.regs[0xd0]==stock0 && p.regs[0x1cc]==stockProfile && p.regs[0x2a]==stockCV);
        a.tick(p,3000+413525,true,false,false,true,true,false,90);
        assert(!a.active() && !p.high && p.starts==1);
        assert(a.history.count==64 && a.history.get(63)->ms==413275);
    }
    // Last three polls from the 0.2.23 hardware run. Only the last poll
    // crosses both thresholds, with thermal and full flags clear.
    {
        Sim p; Guard a; p.regs[7]=0x5440;
        for (unsigned t=0;t<=3000;t+=250)
            a.tick(p,t,true,false,false,t==0,true,false,90);
        for (unsigned t=250;t<=258000;t+=250)
            a.tick(p,3000+t,true,false,false,false,true);
        assert(a.state==running && a.passed && a.limit==90);
        p.regs[7]=0x561e;
        p.regs[0xd6]=0xdd60; p.regs[0xd7]=0x3200;
        p.regs[0x3a]=0; p.regs[0x3e]=0x0600;
        struct Poll { unsigned ms; uint16_t cell,temp,amps,avg,usb; };
        const Poll recorded[]={
            {258308,0xc9f8,0x1a04,0x029a,0x029b,0x03b8},
            {258558,0xc9f8,0x1a04,0x0181,0x0293,0x03bc},
            {258808,0xc9fa,0x1a02,0x015d,0x027e,0x03ce},
        };
        for (const auto &r:recorded) {
            assert(a.state==running && p.high);
            p.regs[0x1a]=r.cell; p.regs[0x1b]=p.regs[0x34]=r.temp;
            p.regs[0x1c]=r.amps; p.regs[0x1d]=r.avg; p.regs[0x51]=r.usb;
            a.tick(p,3000+r.ms,true,false,false,false,true);
            assert(a.sampleMs==r.ms && a.history.get(63)->ms==r.ms);
        }
        assert(a.state==complete && a.reason==taper && !a.dirty && !p.high);
        assert(a.last.prot==0 && a.last.soc<90*256 && a.last.avgAmps==0x027e);
        assert(p.starts==1 && p.regs[0xd0]==stock0 && p.regs[0x1cc]==stockProfile);
    }
    // Supply the two missing registers explicitly. A confirmed taper may
    // end a session early. It must never extend one or report 90% reached.
    for (int scenario=0;scenario<=20;++scenario) {
        Sim p; Guard a; p.regs[7]=84*256;
        for (unsigned t=0;t<=33000;t+=250)
            a.tick(p,t,true,false,false,t==0,true,false,90);
        assert(a.state==running && a.passed && p.high);
        p.regs[0x1a]=0xca06; p.regs[0xd7]=0x3200; p.regs[0xd6]=0xdd60;
        p.regs[0x1c]=0x003c; p.regs[0x1d]=0x027f; p.regs[0x3e]=0x0200;
        Reason expected=lowCurrent;
        switch (scenario) {
        case 0:expected=taper; break;
        case 1:p.regs[0x1c]=0x027f; expected=taper; break;
        case 2:p.regs[0x1d]=0x0280; break; // Exactly IChgTerm
        case 3:p.regs[0x3e]=0x0180; break; // Earlier step
        case 4:p.regs[0x3e]|=0x20; break; // Discharging
        case 5:p.regs[0x3e]|=1; break; // Outside room zone
        case 6:p.regs[0xd7]=0x3100; break; // Constant current
        case 7:p.regs[0x1a]=sessionCV-257; break;
        case 8:p.regs[0x1a]=sessionCV+1; break;
        case 9:p.regs[0x1c]=0; break;
        case 10:p.regs[0x1d]=0xffff; break;
        case 11:p.regs[0x1c]=0xffff; break;
        case 12:p.badRead=0x1d; expected=bus; break;
        case 13:p.badRead=0x3e; expected=bus; break;
        case 14:p.regs[0x34]=38*256; expected=temperature; break;
        case 15:p.regs[0x2a]=stockCV; expected=readback; break;
        case 16:p.regs[0xd7]=0x3600; expected=timer; break;
        case 17:p.noDrop=true; expected=shutdown; break;
        case 18:expected=sampleTimeout; break;
        case 19:p.regs[0x29]++; expected=profile; break;
        case 20:p.regs[0x1c]=0x0280; break;
        }
        a.tick(p,scenario==18?34001:33250,true,false,false,false,true);
        if (scenario==20) {
            assert(a.state==running && p.high); // Exactly IChgTerm
            a.tick(p,33500,true,false,true);
            assert(!p.high && !a.dirty);
            continue;
        }
        assert(a.reason==expected && a.state==(expected==taper?complete:fault));
        if (expected==shutdown) {
            assert(a.dirty && p.regs[0xd0]==guarded0);
            p.noDrop=false;
            a.tick(p,33500,true,false,false);
        }
        if (expected==taper) {
            assert(a.last.avgAmps==0x027f && a.last.fprot==0x0200 && a.last.soc==84*256);
            assert(a.last.term==0x0280 && a.last.cv==sessionCV);
        }
        assert(!p.high && !a.dirty && p.regs[0x2a]==stockCV && p.regs[0xd0]==stock0);
        a.tick(p,34250,true,false,false,true,true,false,90);
        assert(!a.active() && !p.high && p.starts==1);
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
    std::puts("PASS: supervised USB, physical hold, 30 s trial, 60 min session, rollover, shutdown, watchdog and 21 interruptions");
}

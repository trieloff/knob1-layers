#include "../KnobUSB/Controls.h"
#include <cassert>
#include <cstdio>
#include <vector>
using namespace knob;

static std::vector<Report> out;
static void capture(const Report& r){ out.push_back(r); }
static void point(Pointer){}
static void route(int){}
static constexpr int backspace=pos(1,13),shift=pos(4,11);
static void tap(Controls& c,int p,uint32_t now) {
    c.event(p,true,now); c.event(p,false,now+35);
}
static void expect(int i,int code,int mods=0) {
    Report r{}; r.keys[0]=code; r.mods=mods;
    assert(out.at(i)==r);
}
int main() {
    for(int col:{1,2,3,4}) for(bool upper:{false,true}) {
        Controls c(capture,point,route);
        int p=pos(3,col);
        if(upper) c.event(shift,true,0);
        tap(c,p,5); tap(c,p,100);
        if(upper) c.event(shift,false,150);
        out.clear();
        tap(c,backspace,200);
        assert(out.size()==4);
        expect(0,42); expect(1,0); expect(2,base[3][col],upper?32:0); expect(3,0);
        out.clear();
        tap(c,backspace,300);
        assert(out.size()==2); expect(0,42); expect(1,0);
        auto s=c.engine.timing();
        assert(s.shortcuts==1 && s.corrections==1 && s.shortcutGap()==60 && s.correctedGap()==60);
    }
    for (int kind=0;kind<5;kind++) {
        Controls c(capture,point,route);
        tap(c,pos(3,2),1); tap(c,pos(3,2),80);
        if (kind==1) tap(c,pos(3,6),130);
        if (kind==2) c.engine.dial(true,true);
        if (kind==3) tap(c,rightFn,135);
        if (kind==4) tap(c,leftFn,135);
        out.clear();
        tap(c,backspace,kind==0?1080:260);
        assert(out.size()==2 && c.engine.timing().corrections==0);
        expect(0,42); expect(1,0);
    }
    Controls c(capture,point,route);
    for(int i=0;i<6;i++) tap(c,pos(3,6),i*150);
    tap(c,pos(3,6),2500);
    assert(c.engine.timing().intervals==5 && c.engine.timing().wpm()==80);
    std::puts("PASS: Backspace correction, Shift, second delete, timeout, interruption, active typing speed");
}

#include "../KnobUSB/Controls.h"
#include <cassert>
#include <cstdio>
#include <vector>
using namespace knob;

struct Mapping { int p; uint8_t input,output,mods; };
constexpr Mapping marks[]={
    {pos(1,0),53,53,0x12}, {pos(2,1),20,49,4}, {pos(2,2),26,49,6},
    {pos(2,3),8,29,4}, {pos(3,11),52,52,6}, {pos(2,11),47,47,2}
};
static std::vector<Report> out;
static void capture(const Report& r){out.push_back(r);}
static void point(Pointer){}
static void route(int){}
static void tap(Controls& c,int p,uint32_t now) {
    c.event(p,true,now); c.event(p,false,now+25);
}
static void expect(int i,int code,int mods=0) {
    Report r{}; r.mods=mods; r.keys[0]=code;
    assert(out.at(i)==r);
}
int main() {
    for (auto m:marks) for (int shift:{pos(4,0),pos(4,11)}) {
        for (int gap:{34,74,75,130}) {
            Controls c(capture,point,route);
            out.clear();
            tap(c,m.p,5); tap(c,m.p,30+gap);
            c.tick(260);
            if (gap>=75) {
                assert(out.size()==4);
                expect(0,m.input); expect(1,0);
                expect(2,m.input); expect(3,0);
                continue;
            }
            if (m.input==53) {
                assert(out.size()==4);
                expect(0,0,0x12); expect(1,53,0x12); expect(2,0,0x12); expect(3,0);
            } else {
                assert(out.size()==2);
                expect(0,m.output,m.mods); expect(1,0);
            }
            out.clear(); tap(c,pos(1,13),300);
            assert(out.size()==4);
            expect(0,42); expect(1,0); expect(2,m.input); expect(3,0);
            assert(c.engine.timing().corrections==1);
        }
        // Keep Shift+grave and other shifted keys literal. Test Cmd and both layers.
        for (int overlay:{shift,pos(5,3),pos(5,2),leftFn,rightFn}) {
            Controls c(capture,point,route);
            if (overlay==rightFn) tap(c,overlay,0);
            else c.event(overlay,true,0);
            out.clear(); tap(c,m.p,40); tap(c,m.p,100); c.tick(225);
            assert(out.size()==4 && c.engine.timing().shortcuts==0);
            assert(out[0].keys[0]==m.input && out[2].keys[0]==m.input);
        }
        Controls c(capture,point,route);
        out.clear();
        c.event(m.p,true,1); c.tick(181); expect(0,m.input);
        c.event(m.p,false,400); expect(1,0);
        out.clear(); tap(c,m.p,500); tap(c,pos(3,6),530);
        expect(0,m.input); expect(1,0); expect(2,11); expect(3,0);
    }
    for (auto m:marks) for (int gap:{34,35}) {
        Controls c(capture,point,route);
        tap(c,pos(3,6),1); out.clear();
        tap(c,m.p,50); tap(c,m.p,75+gap); c.tick(250);
        if (gap==35) {
            assert(out.size()==4);
            expect(0,m.input); expect(1,0); expect(2,m.input); expect(3,0);
        } else {
            assert(c.engine.timing().shortcuts==1);
            expect(m.input==53?1:0,m.output,m.mods);
            assert(out.back()==Report{});
        }
    }
    {
        Controls c(capture,point,route);
        out.clear();
        // Dvorak / is physical [. Shift must be released before the next key.
        tap(c,pos(2,11),5); tap(c,pos(2,11),58); tap(c,pos(2,7),100);
        assert(out.size()==4);
        expect(0,47,2); expect(1,0); expect(2,24); expect(3,0);
    }
    std::puts("PASS: Oryx punctuation, // to ?, both Shift keys, modifier bypass, timing, correction, held marks, mouse and numpad");
}

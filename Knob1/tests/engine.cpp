#include "../KnobUSB/Engine.h"
#include <algorithm>
#include <cassert>
#include <cstdio>
#include <random>
#include <vector>
using namespace knob;

static std::vector<Report> out;
static void capture(const Report& r) { out.push_back(r); }
static void expect(int i, int mods=0, int code=0, int consumer=0) {
    Report expected{};
    expected.mods=mods;
    expected.keys[0]=code;
    expected.media=consumer;
    assert(out.at(i)==expected);
}
static unsigned checks=0;
struct Run {
    Engine engine{capture};
    Run(){ out.clear(); }
    void press(int p,uint32_t t){ engine.event(p,true,t); }
    void up(int p,uint32_t t){ engine.event(p,false,t); }
    ~Run(){
        assert(!out.empty() && out.back()==Report{});
        ++checks;
    }
};
constexpr int a=pos(3,1), s=pos(3,2), d=pos(3,3), j=pos(3,7), k=pos(3,8);
constexpr int q=pos(2,1), y=pos(2,6), u=pos(2,7);
int main() {
    int positions=0;
    for (int p=0;p<count;p++) {
        if (base[p/cols][p%cols] || p==leftFn || p==rightFn) positions++;
    }
    assert(positions==78);
    for (const auto& h : home) {
        {
            Run r;
            r.press(h.position,1); r.up(h.position,30); r.engine.tick(205);
            assert(out.size()==2);
            expect(0,0,base[h.position/cols][h.position%cols]); expect(1);
        }
        {
            Run r;
            r.press(h.position,100);
            r.engine.tick(99+h.term); assert(out.empty());
            r.engine.tick(100+h.term); expect(0,1<<(h.modifier-224));
            r.up(h.position,500); expect(1);
        }
        {
            Run r;
            int other=left(h.position) ? y : q;
            r.press(h.position,0); r.press(other,15);
            assert(out.empty());
            r.up(other,39);
            int mod=1<<(h.modifier-224);
            expect(0,mod); expect(1,mod,base[other/cols][other%cols]); expect(2,mod);
            r.up(h.position,43); expect(3);
        }
    }
    {
        Run r; // same-hand overlap is committed on the second press
        r.press(a,0); r.press(s,12);
        expect(0,0,4); expect(1);
        r.up(s,20); r.up(a,25); r.engine.tick(200); expect(2,0,22); expect(3);
    }
    {
        Run r; // cross-hand roll
        r.press(d,0); r.press(j,24); r.up(d,32); r.up(j,55);
        expect(0,0,7); expect(1); expect(2,0,13); expect(3);
    }
    {
        Run r; // opposite hand partner held through timeout
        r.press(d,0); r.press(u,40); r.engine.tick(150);
        expect(0,8); expect(1,8,24);
        r.up(d,300); expect(2,0,24); r.up(u,305);
    }
    {
        Run r; // D held, then F + U gives Command-Shift-U
        r.press(d,0); r.engine.tick(150); r.press(pos(3,4),160);
        r.press(u,170); r.up(u,190); expect(2,10,24);
        r.up(pos(3,4),200); expect(4,8); r.up(d,220);
    }
    {
        Run r; // dedicated Cmd+A must not become Cmd+Ctrl
        r.press(pos(5,3),0); r.press(a,10); expect(1,8,4);
        r.up(pos(5,3),44); expect(2,0,4); r.up(a,70);
    }
    {
        Run r; // quick third press prefers text
        r.press(a,0); r.press(k,5); r.press(q,9);
        expect(0,0,4); expect(2,0,14);
        for (auto state:out) assert(!state.mods);
        r.up(a,20); r.up(k,22); r.up(q,30);
    }
    {
        Run r; // wrap at UINT32_MAX
        r.press(d,UINT32_MAX-49); r.engine.tick(99); assert(out.empty());
        r.engine.tick(100); expect(0,8); r.up(d,101);
    }
    for (int c:{1,7}) {
        int p=pos(4,c);
        int indices[]={p,p+1,p+2,p+3};
        do {
            Run r;
            for (int i=0;i<4;i++) r.press(indices[i],i*10);
            expect(0,0,44); expect(1);
            for (int i=0;i<4;i++) r.up(indices[i],50+i);
            assert(out.size()==2);
        } while (std::next_permutation(indices,indices+4));
        {
            Run r;
            r.press(p+1,0); r.press(p,5); r.up(p,10); r.up(p+1,20);
            expect(0,0,base[4][c+1]); assert(out.size()==4);
        }
        {
            Run r;
            r.press(p,0); r.engine.tick(comboMs);
            expect(0,0,base[4][c]); r.up(p,700);
        }
    }
    // Test every former symbol and every numpad position, including releases
    // after FP. Both the original position and its Dvorak legend matter here.
    constexpr int codes[][5]={{36,37,38,84,85},{33,34,35,86,87},{30,31,32,103,99}};
    for (int row=2;row<=4;row++) for (int col=1;col<=10;col++) {
        Run r;
        int p=pos(row,col);
        r.press(leftFn,0); r.press(p,10);
        expect(0,0,col<6 ? base[row][col] : codes[row-2][col-6]);
        if (col>=6) {
            auto pad=numpad[row-2][col-6];
            int i=(row-2)*5+col-6;
            assert(pad.output=="789/*456-+123=."[i]);
            assert(pad.dvorak=="FGCRLDHTNSBMWVZ"[i]);
        } else assert(!binding(p,Layer::numbers).key);
        r.up(leftFn,30); r.up(p,40); expect(1);
        assert(out.size()==2);
    }
    {
        Run r; // H, the right homing bump, must send 5 even on a long hold.
        r.press(leftFn,0); r.press(j,10); r.engine.tick(300); expect(0,0,34);
        r.up(j,310); r.press(pos(5,6),320); expect(2,0,39);
        r.up(pos(5,6),330); r.up(leftFn,340); expect(3);
    }
    {
        Run r; // FP adds no modifier to the original Dvorak apostrophe.
        r.press(pos(4,0),0); r.press(leftFn,1); r.press(q,20);
        expect(1,2,20); r.up(q,30); expect(2,2);
        r.up(leftFn,31); r.up(pos(4,0),34);
    }
    // Random interleavings. Every released matrix must end on a neutral report.
    std::mt19937 rnd(0x8296);
    for(int trial=0;trial<1000;trial++) {
        Run r; uint32_t t=rnd(); bool held[count]{};
        for(int i=0;i<120;i++) {
            int p=rnd()%count;
            t+=rnd()%60;
            held[p]=!held[p]; r.engine.event(p,held[p],t);
        }
        for(int p=0;p<count;p++) if(held[p]) r.up(p,++t);
        r.engine.tick(t+500);
    }
    std::printf("PASS: %u scenarios, including 1,000 randomized sequences\n", checks);
}

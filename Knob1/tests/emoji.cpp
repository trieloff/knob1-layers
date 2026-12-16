#include "../KnobUSB/Controls.h"
#include "../KnobUSB/LightMap.h"
#include <cassert>
#include <cstdio>
#include <vector>
using namespace knob;

static std::vector<Report> out;
static void capture(const Report& r) { out.push_back(r); }
static void noMouse(Pointer) { assert(false); }
static void noRoute(int) { assert(false); }
static constexpr int b=pos(4,6);
static constexpr int keys[]={
    pos(3,1),pos(3,2),pos(3,3),pos(3,4),pos(3,7),pos(3,8),pos(3,9),pos(3,10),
    pos(5,11),pos(4,12),pos(5,12),pos(5,13)
};
static void sequence(uint8_t mods,uint8_t code) {
    Report m{}; m.mods=mods;
    Report k=m; k.keys[0]=code;
    assert((out==std::vector<Report>{m,k,m,{}}));
    out.clear();
}
struct Run : Controls {
    Run(): Controls(capture,noMouse,noRoute) { out.clear(); }
    void tap(int p,uint32_t at) { event(p,true,at); event(p,false,at+30); }
    void enter() {
        tap(b,1); tap(b,85); tick(200);
        assert(out.empty() && layer()==Layer::emoji);
    }
};
int main() {
    for(bool inWord : {false,true}) for(int gap : {5,34,35,74,75}) {
        Run r;
        if(inWord) { r.tap(pos(2,7),20); out.clear(); }
        r.tap(b,100); r.tap(b,130+gap); r.tick(400);
        if(!inWord && gap<75) assert(out.empty() && r.layer()==Layer::emoji);
        else {
            Report letter{}; letter.keys[0]=17;
            assert((out==std::vector<Report>{letter,{},letter,{}}));
            assert(r.layer()==Layer::base);
        }
    }
    // The lead-in is measured from the preceding letter's press. A space
    // immediately permits an intentional pair even during a typing streak.
    for (unsigned lead : {179u,180u}) for (bool space : {false,true}) {
        Run r;
        r.tap(pos(2,7),10);
        if(space) r.tap(pos(5,6),120);
        out.clear();
        r.tap(b,10+lead);
        if(!space && lead<180) assert(out.size()==2 && out[0].keys[0]==17);
        r.tap(b,50+lead);
        r.tick(500);
        if(space || lead==180) assert(out.empty() && r.layer()==Layer::emoji);
        else assert(out.size()==4 && out[2].keys[0]==17 && r.layer()==Layer::base);
    }
    {
        Run r; // Dvorak rabbit with a 10 ms gap between B taps.
        r.tap(pos(2,9),0); r.tap(pos(3,1),60);
        r.tap(b,120); r.tap(b,160);
        r.tap(pos(3,5),220); r.tap(pos(3,8),280); r.tick(500);
        const uint8_t expected[]={18,4,17,17,10,14};
        assert(r.layer()==Layer::base && out.size()==12);
        for(unsigned i=0;i<6;i++) {
            Report letter{}; letter.keys[0]=expected[i];
            assert(out[2*i]==letter && out[2*i+1]==Report{});
        }
    }
    {
        Run r; // A deliberate hold still works immediately after typing.
        r.tap(pos(2,7),1); out.clear();
        r.event(b,true,50); r.tick(400); sequence(9,44);
        r.event(b,false,430); r.tick(600);
        assert(out.empty() && r.layer()==Layer::base);
    }
    {
        Run r;
        r.event(b,true,10); r.tick(359); assert(out.empty());
        r.tick(360); sequence(9,44);
        r.tick(1200); r.event(b,false,1240); r.tick(2000);
        assert(out.empty() && r.layer()==Layer::base);
        r.tap(b,0xfffffff0u); r.tap(b,40); assert(r.layer()==Layer::emoji);
    }
    {
        Run r;
        r.event(b,true,1); r.event(pos(2,7),true,30); r.tick(500);
        assert(out.size()==2 && out[0].keys[0]==17 && out[1].keys[0]==24 && out[1].keys[1]==17);
        r.event(b,false,510); r.event(pos(2,7),false,520);
        assert(out.back()==Report{} && r.layer()==Layer::base);
    }
    for(int p : {leftFn,rightFn,pos(5,3),pos(4,0)}) {
        Run r;
        r.event(p,true,10); out.clear();
        r.event(b,true,20); r.tick(500);
        assert(out.size()==1 && out[0].keys[0]==(p==leftFn?30:17));
        assert(out[0].mods==(p==pos(5,3)?8:p==pos(4,0)?2:0));
        r.event(b,false,510); r.event(p,false,520); r.tick(650);
        assert(r.layer()==(p==rightFn?Layer::mouse:Layer::base) && out.back()==Report{});
    }
    Run r;
    r.enter();
    LightMask expected{};
    for(int i=0;i<12;i++) {
        assert(emojiIndex(keys[i])==i);
        int led=ledIndex(keys[i]); assert(led>=0);
        expected.set(led,0); expected.set(led,2);
        for(int repeat=0;repeat<2;repeat++) {
            uint32_t t=300+1000*i+repeat*500;
            r.event(keys[i],true,t); r.tick(t+430); r.event(keys[i],false,t+440);
            sequence(i<8?3:9,104+i%8);
            assert(r.layer()==Layer::emoji);
        }
    }
    auto actual=lightMask(Layer::emoji);
    assert(!memcmp(expected.bits,actual.bits,sizeof(expected.bits)));
    int exits=0;
    for(int p=0;p<count;p++) {
        if(ledIndex(p)<0 || emojiIndex(p)>=0) continue;
        Run trial; trial.enter();
        trial.tap(p,300); trial.tick(800);
        assert(trial.layer()==Layer::base && out.empty());
        trial.tap(pos(5,6),900);
        assert(out.size()==2 && out[0].keys[0]==44 && out.back()==Report{});
        ++exits;
    }
    assert(exits==66);
    {
        Run trial; trial.enter();
        trial.tap(b,300); trial.tap(b,390); trial.tick(900);
        assert(trial.layer()==Layer::base && out.empty());
    }
    {
        Run trial; trial.enter();
        trial.event(keys[0],true,300); sequence(3,104);
        trial.tap(rightFn,350); trial.event(keys[0],false,410); trial.tick(900);
        assert(trial.layer()==Layer::base && out.empty());
    }
    puts("PASS: literal in-word bb, isolated double B, palette hold, rolls, 12 emoji bindings and lights, 66 silent exits");
}

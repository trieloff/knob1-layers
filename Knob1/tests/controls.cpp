#include "../KnobUSB/Controls.h"
#include "../KnobUSB/Dashboard.h"
#include <cassert>
#include <vector>
#include <array>
#include <cstdio>
using namespace knob;
std::vector<Report> reports;
std::vector<Pointer> moves;
int route=-1;
void keyOut(const Report& r){ reports.push_back(r); }
void mouseOut(Pointer p){ moves.push_back(p); }
void choose(int i){ route=i; }
int main(){
    const uint8_t mac[]={1,2,3,4,5,6};
    uint8_t addr[3][6];
    char names[3][16];
    for (unsigned i=1;i<=3;i++) {
        assert(slot_for_route(ROUTE_SLOT1+i-1)==i);
        assert(valid_slot(i) && strlen(slot_name(i))<=15);
        slot_address(addr[i-1],mac,i);
        slot_namespace(names[i-1],"nimble_bond",i);
        char phy[16]; slot_namespace(phy,"phy",i);
        assert(!strcmp(phy,"kn36244c3b4"));
        for(unsigned j=0;j<i-1;j++) {
            assert(strcmp(names[i-1],names[j]));
            assert(memcmp(addr[i-1],addr[j],6));
            assert(strcmp(slot_name(i),slot_name(j+1)));
        }
    }
    assert(addr[0][1]==(5^0x59) && addr[0][5]==0xc1);
    assert(!strcmp(names[0],"kn34fe91638") && !strcmp(slot_name(1),"Knob.1 Layers"));
    assert(!slot_for_route(ROUTE_REPLACE) && !slot_for_route(ROUTE_USB));
    assert(!valid_slot(0) && !valid_slot(4));
    assert(!radio_has_inputs(false,22));
    assert(!radio_has_inputs(true,2) && !radio_has_inputs(true,4));
    assert(radio_has_inputs(true,6) && radio_has_inputs(true,22));
    for (int state:{RADIO_WAIT,RADIO_VERIFY,RADIO_INIT}) {
        assert(!radio_usb_fallback(state,true,19999));
        assert(radio_usb_fallback(state,true,20000));
    }
    for (int state:{RADIO_FAULT,RADIO_TIMEOUT}) {
        assert(!radio_usb_fallback(state,true,2999));
        assert(radio_usb_fallback(state,true,3000));
    }
    for (int state:{RADIO_PAIR,RADIO_PIN,RADIO_LINK,RADIO_OFF})
        assert(!radio_usb_fallback(state,true,90000));
    for (int i=0;i<=RADIO_REPLACE;i++) assert(!radio_usb_fallback(i,false,90000));
    // In a fast word even a 35 ms release gap should produce two vowels.
    for (auto spelling : {std::array<int,4>{pos(2,7),pos(3,2),pos(3,2),pos(3,6)},  // good
                          std::array<int,4>{pos(3,9),pos(3,3),pos(3,3),pos(3,6)}}) { // need
        for (int gap : {35,45,65,75,95,160}) {
            Controls word(keyOut,mouseOut,choose);
            reports.clear();
            auto type=[&](int p,int t){ word.event(p,true,t); word.event(p,false,t+40); };
            type(spelling[0],0); type(spelling[1],70);
            type(spelling[2],110+gap); type(spelling[3],180+gap);
            word.tick(400+gap);
            assert(reports.size()==8);
            int i=0;
            for(int p : spelling) {
                Report letter{}; letter.keys[0]=base[p/cols][p%cols];
                assert(reports[i++]==letter);
                assert(reports[i++]==Report{});
            }
        }
    }
    // Intentional shortcuts still work inside a word or after a brief pause.
    for (int col : {1,2,3,4}) for (int lead : {179,180}) {
        Controls c(keyOut,mouseOut,choose);
        int p=pos(3,col),g=pos(2,7),gap=lead==179?34:74;
        c.event(g,true,0); c.event(g,false,40);
        reports.clear();
        c.event(p,true,lead); c.event(p,false,lead+40);
        c.event(p,true,lead+40+gap); c.event(p,false,lead+80+gap);
        assert(reports.size()==(col==3 ? 2 : 4));
        assert(reports[0].mods==(col==3 ? 6 : 4));
        assert(reports.back()==Report{});
    }
    for (int col : {1,2,3,4}) {
        Controls repeated(keyOut,mouseOut,choose);
        reports.clear();
        int p=pos(3,col);
        repeated.event(p,true,1); repeated.event(p,false,45);
        repeated.tick(119); assert(reports.empty());
        repeated.event(p,true,120); repeated.event(p,false,165);
        repeated.tick(240);
        Report letter{}; letter.keys[0]=base[3][col];
        assert(reports.size()==4 && reports[0]==letter && reports[2]==letter);
        assert(reports[1]==Report{} && reports[3]==Report{});
    }
    for (int col : {1,2,4}) for(bool upper:{false,true}){
        Controls c(keyOut,mouseOut,choose);
        if(upper) c.event(pos(4,11),true,1);
        reports.clear();
        int p=pos(3,col);
        c.event(p,true,2); c.event(p,false,45);
        assert(reports.empty());
        c.event(p,true,119); c.event(p,false,159);
        assert(reports.size()==4 && reports[2].keys[0]==base[3][col]);
        assert(reports[0].mods==4 && reports[0].keys[0]==9 && reports[1]==Report{});
        assert(reports[2].mods==(upper ? 32 : 0) && !reports[3].keys[0]);
        reports.clear();
        c.event(p,true,300); c.event(p,false,340); c.tick(415);
        assert(reports.size()==2 && reports[0].mods==(upper ? 32 : 0));
    }
    for (bool upper:{false,true}) {
        Controls e(keyOut,mouseOut,choose);
        int p=pos(3,3);
        if (upper) e.event(pos(4,11),true,1);
        reports.clear();
        e.event(p,true,2); e.event(p,false,45);
        e.event(p,true,119); e.event(p,false,159);
        assert(reports.size()==2 && reports[0].keys[0]==31);
        assert(reports[0].mods==(upper?38:6) && reports[1].mods==(upper?32:0));
        if (upper) e.event(pos(4,11),false,241);
        reports.clear();
        e.event(p,true,300); e.event(p,false,340); e.tick(415);
        assert(reports.size()==2 && reports[0].mods==0 && reports[0].keys[0]==7);
        e.event(p,true,550); e.tick(700); e.event(p,false,710);
        assert(reports.size()==4 && reports[2].mods==8 && reports[3]==Report{});
    }
    // Cover a full left FP session, including temporary mouse override.
    for (bool mouse : {false,true}) {
        Controls pad(keyOut,mouseOut,choose);
        reports.clear();
        if (mouse) { pad.event(rightFn,true,1); pad.event(rightFn,false,2); }
        pad.event(leftFn,true,3);
        assert(pad.layer()==Layer::numbers);
        const uint8_t expected[]={36,37,38,84,85,33,34,35,86,87,30,31,32,103,99,39};
        for (int i=0;i<16;++i) {
            int p=i==15 ? pos(5,6) : pos(2+i/5,6+i%5);
            pad.event(p,true,5+30*i); pad.event(p,false,25+30*i);
            Report digit{};
            digit.keys[0]=expected[i];
            assert(reports.at(2*i)==digit && reports.at(2*i+1)==Report{});
        }
        pad.event(leftFn,false,500);
        assert(pad.layer()==(mouse ? Layer::mouse : Layer::base));
        assert(reports.size()==32 && moves.empty() && route==-1);
    }
    Controls c(keyOut,mouseOut,choose);
    reports.clear();
    auto tap=[&](int p,int t){c.event(p,true,t); c.event(p,false,t+1);};
    tap(rightFn,1); assert(c.layer()==Layer::mouse);
    for(int p : {pos(4,12),pos(5,11),pos(5,12),pos(5,13)}) tap(p,3);
    assert(moves[0].y<0 && moves[1].x<0 && moves[2].y>0 && moves[3].x>0);
    c.event(pos(4,1),true,8); c.event(pos(4,2),true,12);
    assert(moves.back().buttons==3 && c.mouseButtons()==3);
    c.event(pos(4,2),false,13); c.event(pos(5,11),true,20); c.tick(920);
    assert(moves.back().buttons==1 && moves.back().x< -2);
    tap(rightFn,950); assert(!moves.back().buttons && !c.mouseButtons() && c.layer()==Layer::base);
    c.event(pos(4,1),false,960);c.event(pos(5,11),false,970);
    assert(reports.empty());
    tap(pos(5,11),980);assert(reports[0].keys[0]==80);
    c.event(leftFn,true,1000);
    for(int i=0;i<3;i++){ tap(pos(0,10+i),1010+i*10); assert(route==i); }
    c.event(leftFn,false,1100);
    tap(rightFn,1120);
    reports.clear();
    for(int i=0;i<3;i++){ tap(pos(0,1+i),1125+i*5); assert(route==ROUTE_SLOT1+i); }
    for(int i=0;i<3;i++){ tap(pos(0,10+i),1150+i*10); assert(route==i); }
    assert(reports.empty());
    tap(rightFn,1200);
    tap(pos(0,10),1230);
    assert(reports.size()==2 && reports[0].keys[0]==67);
    reports.clear();
    c.engine.dial(false,false); c.engine.dial(false,true);
    c.engine.dial(true,false); c.engine.dial(true,true);
    assert(reports[0].mods==8 && reports[0].keys[0]==56 && reports[2].mods==10 && reports[2].keys[0]==56);
    assert(reports[4].media==0xea && reports[6].media==0xe9 && reports[7]==Report{});
    Dial d;
    for(int val : {3,2,3,2,0,1}) assert(d.sample(val)==0);
    assert(d.sample(3)==-1);
    for(int val : {1,0,2}) assert(d.sample(val)==0);
    assert(d.sample(3)==1);
    Dashboard v{}; screen::Row frame[310]; screen::Canvas canvas(frame,0,310);
    assert(v.feed.parse("@BB1|gpt-6.3-astra|76|ACTIVE"));
    for (const char* q : {"@BB1|bad|101|IDLE","@BB1|bad|0|FOO?","@BB1|x|-2|FOO","hello"}) assert(!v.feed.parse(q));
    for (const char* model:{"gpt-6.3-astra","a-veryverylongname-model","0123456789ABCDEFGHIJKLMN",""}) {
        strcpy(v.feed.model,model);
        for(int i=0;i<=RADIO_REPLACE;i++) for (int l=0;l<=2;l++) for(int dial=-2;dial<=2;dial++) {
            v.layer=Layer(l); v.radio=i; v.linked=i==RADIO_LINK; v.seconds=i==RADIO_PIN?37:i==RADIO_PAIR?90:0; v.mouseButtons=(dial+2)%4; v.battery=i?100:16;
            v.slot=1+l; v.wired=dial>=0;
            v.offPage=dial==2;
            v.charge=charging::State((i+l)%7); v.chargeLeft=60; v.chargeWhy=14;
            if (i==RADIO_WAIT && v.wired) v.seconds=20;
            canvas.draw(v);
            // 100 x 310 stadium-shaped bezel, with at least 8 pixels of inset.
            for (int y=0;y<310;y++) for (int x=0;x<100;x++) if (canvas.pixels[y][x]) {
                int dx=x-50,dy=y<50 ? 50-y : y>259 ? y-259 : 0;
                assert(y>=24 && y<286 && dx*dx+dy*dy<=42*42);
            }
        }
    }
    std::puts("PASS: good and need, 34/35 and 74/75 ms boundaries, umlauts, Euro, E tap, E hold, shift, clicks/drag, mouse exit, arrows, routes, dials, feed, display");
}

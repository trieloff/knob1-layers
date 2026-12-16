#include "../KnobUSB/Dashboard.h"
#include <cassert>
#include <cstdio>
#include <set>
using namespace screen;

static Row frame[310];
static void compare(const Dashboard& d) {
    Canvas(frame,0,310).draw(d);
    Row stripe[20];
    for (int y=0;y<310;y+=20) {
        int n=lo(20,310-y);
        memset(stripe,0xaa,sizeof stripe);
        Canvas(stripe,y,n).draw(d);
        assert(!memcmp(frame+y,stripe,n*sizeof(Row)));
        if (n<20) assert(stripe[n][0]==0xaaaa);
    }
    for (int y=0;y<310;y++) for (int x=0;x<100;x++) if (frame[y][x]) {
        int dx=x-50,dy=y<50 ? 50-y : y>259 ? y-259 : 0;
        assert(y>=24 && y<286 && dx*dx+dy*dy<=42*42);
    }
}
int main() {
    static_assert(sizeof(Row)*20==4000);
    assert(mix(black,red,0)==black && mix(black,red,256)==red);
    assert((mix(rgb(0xff0000),black,157)&0x7ff)==0);
    assert((mix(black,rgb(0x0000ff),64)&0xffe0)==0);
    Dashboard d{};
    d.wired=true;
    d.battery=68;
    assert(d.feed.parse("@BB1|gpt-6.3-astra|61|ACTIVE"));
    compare(d);
    std::set<Ink> inks;
    for (const auto& row:frame) for (Ink c:row) inks.insert(c);
    assert(inks.size()>100);
    d.chargeLimit=90; d.chargeCode=123456; d.codeSeconds=60;
    compare(d);
    d.chargeLimit=80; d.chargeCode=999999; d.codeSeconds=1;
    compare(d);
    d.chargeCode=0;
    for (int p=-1;p<=100;p++) { d.feed.percent=p; compare(d); }
    for (unsigned slot=1;slot<=3;slot++) {
        d.slot=slot;
        for (int r=0;r<=RADIO_REPLACE;r++) {
            d.radio=r; d.seconds=(r==RADIO_PIN || r==RADIO_PAIR)?90:20;
            d.digits=4;
            compare(d);
        }
    }
    d.radio=RADIO_OFF;
    d.layer=knob::Layer::mouse;
    compare(d);
    Ink a=frame[80][20],b=frame[80][77];
    d.mouseButtons=1; compare(d); assert(a!=frame[80][20] && b==frame[80][77]);
    d.mouseButtons=2; compare(d); assert(a==frame[80][20] && b!=frame[80][77]);
    d.layer=knob::Layer::numbers; compare(d);
    d.layer=knob::Layer::emoji; compare(d);
    d.layer=knob::Layer::base;
    d.feed={}; compare(d);
    d.offPage=true; compare(d);
    for (auto reason:{charging::lowCurrent,charging::sampleTimeout,charging::taper}) {
        d.charge=reason==charging::taper?charging::complete:charging::fault;
        d.chargeWhy=reason;
        d.layer=knob::Layer::base;
        d.offPage=true; compare(d);
        d.offPage=false; compare(d);
        d.layer=knob::Layer::mouse; compare(d);
    }
    d.sleep=true; compare(d);
    for (const auto& row:frame) for (Ink c:row) assert(!c);
    printf("PASS: RGB565, %zu base colors, exact 20-row transfers, full gauge range, button overlays and bezel\n",inks.size());
}

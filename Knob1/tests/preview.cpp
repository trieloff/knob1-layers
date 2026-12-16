#include "../KnobUSB/Dashboard.h"
#include <cstdio>
// Export the real 100 x 310 firmware frame buffer with sample status fields.
int main(int argc,char** argv) {
    Dashboard ui{};
    ui.wired=true; ui.battery=68;
    ui.feed.parse("@BB1|gpt-6.3-astra|61|ACTIVE");
    screen::Row frame[310]; screen::Canvas c(frame,0,310);
    const char* mode=argc>1 ? argv[1] : "";
    if (!strcmp(mode,"mouse")) ui.layer=knob::Layer::mouse;
    if (!strcmp(mode,"emoji")) ui.layer=knob::Layer::emoji;
    if (!strcmp(mode,"num")) ui.layer=knob::Layer::numbers;
    if (!strcmp(mode,"pair")) { ui.radio=RADIO_PAIR; ui.seconds=86; }
    if (!strcmp(mode,"pin")) { ui.radio=RADIO_PIN; ui.seconds=42; ui.digits=4; }
    if (!strcmp(mode,"link")) { ui.radio=RADIO_LINK; ui.linked=true; }
    if (!strcmp(mode,"wait")) { ui.radio=RADIO_WAIT; ui.seconds=17; }
    if (!strcmp(mode,"replace")) ui.radio=RADIO_REPLACE;
    if (!strcmp(mode,"switch")) ui.switching=true;
    if (!strcmp(mode,"wait") || !strcmp(mode,"pair")) ui.slot=2;
    if (!strcmp(mode,"trial")) { ui.charge=charging::trial; ui.chargeLeft=28; ui.layer=knob::Layer::mouse; }
    if (!strcmp(mode,"charge")) { ui.charge=charging::running; ui.chargeLeft=57; }
    if (!strcmp(mode,"approve")) { ui.chargeLimit=90; ui.chargeCode=123456; ui.codeSeconds=47; }
    if (!strcmp(mode,"off")) ui.offPage=true;
    if (!strcmp(mode,"offtest")) { ui.offPage=true; ui.charge=charging::trial; ui.chargeLeft=17; }
    if (!strcmp(mode,"vision")) { ui.slot=2; ui.radio=RADIO_LINK; }
    if (!strcmp(mode,"phone")) { ui.slot=3; ui.radio=RADIO_LINK; ui.feed={}; ui.wired=false; }
    if (!strcmp(mode,"mac")) { ui.slot=1; ui.radio=RADIO_LINK; }
    if (!strcmp(mode,"right")) { ui.layer=knob::Layer::mouse; ui.mouseButtons=2; ui.slot=2; ui.radio=RADIO_LINK; }
    if (!strcmp(mode,"pin")) ui.slot=3;
    if (!strcmp(mode,"empty")) ui.feed={};
    if (!strcmp(mode,"verify")) { ui.radio=RADIO_VERIFY; ui.seconds=17; ui.slot=3; }
    if (!strcmp(mode,"limit")) { ui.charge=charging::complete; ui.chargeWhy=charging::voltage; ui.layer=knob::Layer::mouse; }
    c.draw(ui);
    std::printf("P6\n100 310\n255\n");
    for (auto& row:frame) for (auto rgb:row) {
        std::putchar((rgb>>11)*255/31); std::putchar(((rgb>>5)&63)*255/63); std::putchar((rgb&31)*255/31);
    }
}

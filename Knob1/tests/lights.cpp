#include "../KnobUSB/LightMap.h"
#include <cassert>
#include <cstdio>
#include <initializer_list>
using namespace knob;

int main(int argc,char**) {
    bool seen[128]{};
    int total=0;
    for (int p=0;p<count;p++) {
        int i=ledIndex(p);
        if (argc>1) std::printf("%d ",i);
        if (i<0) continue;
        assert(i<127 && !seen[i]);
        seen[i]=true;
        ++total;
    }
    if (argc>1) return 0;
    assert(total==78 && !seen[70] && ledIndex(pos(4,1))==74 && ledIndex(pos(5,6))==89);
    for (bool leftHeld:{false,true}) for (bool rightHeld:{false,true}) {
        Layer layer=activeLayer(leftHeld,rightHeld);
        auto mask=lightMask(layer);
        int lit=0, bits=0;
        for (const auto& chip:mask.bits) for (auto v:chip) bits+=__builtin_popcount(v);
        for (int p=0;p<count;p++) {
            int r=p/cols,c=p%cols;
            bool pad=(r>=2 && r<=4 && c>=6 && c<=10) || p==pos(5,6);
            bool mouse=(r==0 && ((c>=1 && c<=3) || (c>=9 && c<=12))) || p==pos(4,1) || p==pos(4,2) || p==pos(4,12) || (r==5 && c>=11);
            bool expected=leftHeld ? pad : rightHeld && mouse;
            assert(litOnLayer(p,layer)==expected);
            int i=ledIndex(p);
            if (i<0) { assert(!expected); continue; }
            int slot=i<64 ? i : i-63;
            for (int ch=0;ch<3;ch++) {
                int reg=(slot&3)*6+2*ch+(slot>>5);
                bool enabled=mask.bits[i>=64][reg] & (1u<<((slot>>2)&7));
                assert(enabled==(expected && ch!=(leftHeld ? 2 : 0)));
            }
            if (expected) ++lit;
        }
        assert(lit==(leftHeld ? 16 : rightHeld ? 13 : 0));
        assert(bits==2*lit);
    }
    for (Layer l : {Layer::pairing,Layer::passkey,Layer::retry,Layer::replace}) {
        auto mask=lightMask(l);
        int bits=0;
        for (auto& chip:mask.bits) for (auto b:chip) bits+=__builtin_popcount(b);
        assert(bits==2*(l==Layer::passkey?14:l==Layer::retry?6:l==Layer::replace?4:2));
        assert(litOnLayer(pos(0,0),l) && litOnLayer(pos(0,12),l));
    }
    std::puts("PASS: 78 ANSI positions, base off, 16 numpad, 13 mouse, pairing and PIN lights");
}

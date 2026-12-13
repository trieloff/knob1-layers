#pragma once
#include <stdint.h>

namespace knob {
constexpr int cols = 14, rows = 6, count = rows * cols;
constexpr int pos(int row, int col) { return row * cols + col; }
constexpr int leftFn = pos(5,1), rightFn = pos(5,10);
constexpr uint32_t comboMs = 40;
constexpr uint8_t debounceMs = 5;

// USB HID keyboard page, physical positions. macOS does the Dvorak translation.
constexpr uint8_t base[rows][cols] = {
    {41,58,59,60,61,62,63,64,65,66,67,68,69,76},
    {53,30,31,32,33,34,35,36,37,38,39,45,46,42},
    {43,20,26,8,21,23,28,24,12,18,19,47,48,49},
    {57,4,22,7,9,10,11,13,14,15,51,52,40,0},
    {225,29,27,6,25,5,17,16,54,55,56,229,82,0},
    {224,0,226,227,0,0,44,0,0,228,0,80,81,79}
};
struct Dual { int position; uint8_t modifier; uint16_t term; };
constexpr Dual home[] = {
    {pos(3,1),224,200}, {pos(3,2),226,180}, {pos(3,3),227,150}, {pos(3,4),225,200},
    {pos(3,7),229,200}, {pos(3,8),231,200}, {pos(3,9),226,200}, {pos(3,10),228,160}
};
constexpr bool left(int p) { return p % cols <= 5; }
constexpr int spaceGroup(int p) {
    return p>=pos(4,1) && p<=pos(4,4) ? 1 :
           p>=pos(4,7) && p<=pos(4,10) ? 2 : 0;
}
struct Action {
    uint8_t key = 0;
    uint8_t mods = 0;
    uint16_t media = 0;
};
constexpr Action key(uint8_t code, uint8_t mods=0) { return {code,mods,0}; }
constexpr Action media(uint16_t code) { return {0,0,code}; }

// Left FP. Keep the digits on number-row usages and use dedicated keypad
// operators so no synthesized Shift or Option leaks into a neighboring key.
struct PadKey { uint8_t usage; char output, dvorak; };
constexpr PadKey numpad[3][5] = {
    {{36,'7','F'}, {37,'8','G'}, {38,'9','C'}, {84,'/','R'},  {85,'*','L'}},
    {{33,'4','D'}, {34,'5','H'}, {35,'6','T'}, {86,'-','N'},  {87,'+','S'}},
    {{30,'1','B'}, {31,'2','M'}, {32,'3','W'}, {103,'=','V'}, {99,'.','Z'}}
};
enum class Layer : uint8_t { base, numbers, mouse, pairing, passkey, retry, replace, emoji };
constexpr int emojiKey=pos(4,6); // Dvorak B
// Order matches emoji/keys.json. Keep home and directional groups separate.
constexpr int emojiPositions[]={
    pos(3,1),pos(3,2),pos(3,3),pos(3,4),pos(3,7),pos(3,8),pos(3,9),pos(3,10),
    pos(5,11),pos(4,12),pos(5,12),pos(5,13)
};
constexpr int emojiIndex(int p) {
    for (int i=0;i<12;i++) if (p==emojiPositions[i]) return i;
    return -1;
}
constexpr Action emojiAction(int index) {
    // BetterTouchTool, Control+Shift+F13…20 or Control+Command+F13…16.
    return index<0 || index>=12 ? Action{} : key(104+index%8,index<8 ? 3 : 9);
}
constexpr Layer activeLayer(bool sym, bool pointer) {
    return sym ? Layer::numbers : pointer ? Layer::mouse : Layer::base;
}
constexpr bool pointerKey(int p) {
    return p==pos(4,1) || p==pos(4,2) || p==pos(4,12) ||
           (p>=pos(5,11) && p<=pos(5,13));
}
constexpr Action binding(int p, Layer layer) {
    if (layer!=Layer::numbers) return {};
    int r=p/cols, c=p%cols;
    if (r>=2 && r<=4 && c>=6 && c<=10) return key(numpad[r-2][c-6].usage);
    if (p==pos(5,6)) return key(39);
    return {};
}
constexpr bool transportKey(int p) { return p>=pos(0,10) && p<=pos(0,12); }
constexpr bool slotKey(int p) { return p>=pos(0,1) && p<=pos(0,3); }
constexpr bool litOnLayer(int p,Layer l) {
    if (l==Layer::emoji) return emojiIndex(p)>=0;
    // F10–F12 remain available on left FP, but only the pad lights up.
    if (l==Layer::numbers) return binding(p,l).key!=0;
    if (l==Layer::mouse && p==pos(0,9)) return true;
    if (l==Layer::replace) return p==pos(0,0) || p==pos(0,12) || p==leftFn || p==pos(0,13);
    if ((l==Layer::mouse || l==Layer::retry) && slotKey(p)) return true;
    if (l==Layer::pairing || l==Layer::passkey || l==Layer::retry) {
        if (p==pos(0,0) || p==pos(0,12)) return true;
        if (l==Layer::retry) return p==pos(0,10);
        return l==Layer::passkey && ((p>=pos(1,1) && p<=pos(1,10)) || p==pos(1,13) || p==pos(3,12));
    }
    return l==Layer::mouse && (pointerKey(p) || transportKey(p));
}
inline Action lookup(int p, bool sym) {
    Action a=binding(p,activeLayer(sym,false));
    return (a.key || a.media || a.mods) ? a : key(base[p/cols][p%cols]);
}
} // namespace knob

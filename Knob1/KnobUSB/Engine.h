#pragma once
#include "Layout.h"
#include <string.h>

namespace knob {
// Immutable snapshots, so duplicate modifiers and layer changes on release
// never cause a release of a key still held by a different finger.
struct Report {
    uint8_t mods = 0;
    uint8_t keys[6] = {};
    uint16_t media = 0;
    bool operator==(const Report &other) const {
        return mods==other.mods && media==other.media && !memcmp(keys,other.keys,6);
    }
};
// Aggregate only, in RAM. Never retain a list of key codes or timings.
struct TypingStats {
    uint32_t intervals=0,shortcuts=0,corrections=0;
    uint64_t activeMs=0,gapMs=0,correctedGapMs=0;
    unsigned wpm() const { return activeMs ? unsigned((12000ULL*intervals)/activeMs) : 0; }
    unsigned shortcutGap() const { return shortcuts ? unsigned(gapMs/shortcuts) : 0; }
    unsigned correctedGap() const { return corrections ? unsigned(correctedGapMs/corrections) : 0; }
};
class Engine {
    using Emit = void (*)(const Report&);
    Emit emit;
    Report last{};
    bool down[count]{}, consumed[count]{};
    Action active[count]{};
    const Dual *pending = nullptr;
    uint32_t since = 0;
    int following = -1;
    int chord[4]{};
    unsigned members = 0;
    uint32_t first = 0;

    // Vowels, punctuation and B share one pending tap. Overlapping another
    // key commits a literal mark or B, so rolls preserve typing order.
    int pressedMark=-1;
    uint32_t markAt=0;
    static constexpr uint32_t markHoldMs=180, paletteMs=350;
    bool emojiMode=false;
    int firstTap=-1;
    uint32_t releasedAt=0;
    // A letter pressed in quick succession gets a shorter second-tap window.
    // Measure the lead-in from press to press, then the gap from release.
    static constexpr uint32_t leadMs=180, typingMs=35, isolatedMs=75;
    uint32_t doubleMs=isolatedMs,previousAt=0;
    bool previousLetter=false,previousText=false;
    TypingStats stats{};
    Action replacement{};
    uint32_t shortcutAt=0,shortcutGap=0;
    static constexpr uint32_t correctionMs=1000;
    static bool dvorakLetter(int p) {
        return (p>=pos(2,4) && p<=pos(2,10)) || (p>=pos(3,1) && p<=pos(3,10)) ||
               (p>=pos(4,2) && p<=pos(4,10));
    }
    static bool vowel(int p) { return p>=pos(3,1) && p<=pos(3,4); }
    // Voyager GGbbbA, Main, with a bare grave and the Mac's side-specific BTT rule.
    static Action punctuation(int p,uint8_t mods) {
        if (mods) return {};
        if (p==pos(1,0)) return key(53,0x12); // Right Control + left Shift + grave -> ⸺
        if (p==pos(2,1)) return key(49,4); // ' -> «
        if (p==pos(2,2)) return key(49,6); // , -> »
        if (p==pos(2,3)) return key(29,4); // . -> …
        if (p==pos(2,11)) return key(47,2); // Dvorak / -> ? (Shift + physical [)
        if (p==pos(3,11)) return key(52,6); // - -> —
        return {};
    }
    void holdMark() {
        if (pressedMark<0) return;
        active[pressedMark]=lookup(pressedMark,false);
        pressedMark=-1;
        publish();
    }
    void flushTap() {
        if (firstTap!=-1) { tap(lookup(firstTap,false)); firstTap=-1; }
    }
    static void add(Report& out, Action action) {
        out.mods |= action.mods;
        if (action.media) out.media = action.media;
        uint8_t k = action.key;
        if (k>=224 && k<=231) out.mods |= 1u << (k-224);
        else if (k) {
            for (auto& slot : out.keys) {
                if (slot==k) return;
                if (!slot) { slot=k; return; }
            }
        }
    }
    void publish(Action extra={}) {
        Report next{};
        for (auto action : active) add(next,action);
        add(next,extra);
        if (!(last==next)) { last=next; emit(next); }
    }
    void tap(Action a) { publish(a); publish(); }
    // Send separate modifier and key edges for Mac shortcuts.
    void shortcut(Action a) {
        Report modifiers{};
        modifiers.mods=a.mods;
        emit(modifiers);
        Report action=modifiers;
        action.keys[0]=a.key;
        emit(action);
        emit(modifiers);
        emit(last);
    }
    void start(int p, uint32_t now) {
        if (p==leftFn || p==rightFn) return;
        const bool sym=down[leftFn];
        // A held home modifier may be stacked with another on its own
        // hand. Opposite-hand partners and dedicated Cmd+A stay literal.
        bool stackable=false;
        if (last.mods) {
            for (const auto& dual : home) {
                if (left(p)==left(dual.position) && active[dual.position].key==dual.modifier)
                    stackable=true;
            }
        }
        if (!sym && (!last.mods || stackable || (vowel(p) && !(last.mods & ~0x22)))) {
            for (const auto& dual : home) if (dual.position==p) {
                pending=&dual;
                since=now;
                return;
            }
        }
        active[p]=lookup(p,sym);
        publish();
    }
    void resolve(bool hold) {
        const int p=pending->position;
        if (hold) {
            active[p]=key(pending->modifier);
            publish();
        } else {
            tap(lookup(p,false));
        }
        pending=nullptr;
        if (following!=-1) {
            // The partner was pressed before any layer change. Treat it as
            // a literal key in this roll/chord, even on the home row.
            active[following]=lookup(following,false);
            following=-1;
            publish();
        }
    }
    void flushCombo() {
        for (unsigned i=0;i<members;i++) {
            active[chord[i]]=lookup(chord[i],false);
            publish();
        }
        members=0;
    }
public:
    explicit Engine(Emit cb) : emit(cb) {}
    bool inEmoji() const { return emojiMode; }
    void emojiPress(int p) {
        Action action=emojiAction(emojiIndex(p));
        if (action.key) shortcut(action);
        else emojiMode=false;
    }
    const TypingStats& timing() const { return stats; }
    void interrupt() {
        replacement={};
        previousLetter=previousText=false;
        flushTap();
        holdMark();
    }
    void dial(bool volume,bool positive) {
        interrupt();
        if (members) flushCombo();
        if (pending) resolve(false);
        if (volume) tap(media(positive ? 0xe9 : 0xea));
        // Physical slash is Z under macOS Dvorak. Avoid mixing a dial
        // shortcut with an unrelated held key or modifier.
        else if (last==Report{}) tap(key(56,positive ? 10 : 8));
    }
    void tick(uint32_t now) {
        if (replacement.key && now-shortcutAt>=correctionMs) replacement={};
        if (pressedMark==emojiKey) {
            if (now-markAt>=paletteMs) {
                pressedMark=-1;
                consumed[emojiKey]=true;
                interrupt();
                shortcut(key(44,9)); // Control + Command + Space
            }
        } else if (pressedMark>=0 && now-markAt>=markHoldMs) holdMark();
        if (firstTap!=-1 && now-releasedAt>=doubleMs) flushTap();
        if (pending && now-since >= pending->term) resolve(true);
        if (members && now-first >= comboMs) flushCombo();
    }
    void event(int p, bool pressed, uint32_t now, bool allowMarks=true) {
        if (p<0 || p>=count || down[p]==pressed) return;
        tick(now);
        down[p]=pressed;
        if (pressed) {
            if (vowel(p) || p==emojiKey || punctuation(p,last.mods).key) {
                const bool inWord=previousLetter && now-previousAt<leadMs;
                doubleMs=inWord ? typingMs : isolatedMs;
                // In a fast word, B still supports the palette hold, but a
                // tap is literal. Decide this on the first press of the pair.
                if (inWord && p==emojiKey) doubleMs=0;
            }
            previousLetter=dvorakLetter(p) && !down[leftFn] && !(last.mods & ~0x22);
            bool text=previousLetter || (p==pos(5,6) && !down[leftFn] && !(last.mods & ~0x22));
            uint32_t interval=now-previousAt;
            if (previousText && text && interval && interval<1000) {
                stats.intervals++;
                stats.activeMs+=interval;
            }
            previousText=text;
            previousAt=now;
            Action original=replacement;
            replacement={};
            if (original.key && p==pos(1,13) && !(last.mods & ~0x22) && !last.keys[0]) {
                // Replace the last symbol exactly once, even if Shift was released.
                consumed[p]=true;
                Report erase{};
                erase.keys[0]=42;
                emit(erase);
                emit(Report{});
                Report letter{};
                add(letter,original);
                emit(letter);
                emit(last);
                stats.corrections++;
                stats.correctedGapMs+=shortcutGap;
                return;
            }
        }
        if (firstTap!=-1) {
            if (pressed && p==firstTap) {
                firstTap=-1;
                consumed[p]=true;
                if (p==emojiKey) {
                    interrupt();
                    emojiMode=true;
                    return;
                }
                replacement=key(base[p/cols][p%cols],last.mods & 0x22);
                shortcutAt=now;
                shortcutGap=now-releasedAt;
                stats.shortcuts++;
                stats.gapMs+=shortcutGap;
                Action mark=punctuation(p,last.mods);
                if (mark.key) {
                    if (p==pos(1,0)) shortcut(mark);
                    else tap(mark);
                    return;
                }
                if (p==pos(3,3)) {
                    // Dvorak E twice = Euro via Option + Shift + 2.
                    tap(key(31,6));
                    return;
                }
                // macOS Dvorak: physical F is U. Option-U is the diaeresis
                // dead key. Exclude held Shift until typing the vowel itself.
                Report accent{};
                accent.mods=4;
                accent.keys[0]=9;
                emit(accent);
                emit(Report{});
                last={};
                tap(key(base[p/cols][p%cols]));
                return;
            }
            flushTap();
        }
        if (pressedMark!=-1) {
            if (!pressed && p==pressedMark) {
                pressedMark=-1;
                if (!doubleMs) {
                    tap(lookup(p,false));
                    return;
                }
                firstTap=p;
                releasedAt=now;
                return;
            }
            holdMark();
        }
        if (!pressed && consumed[p]) { consumed[p]=false; return; }
        if (members && (!pressed || spaceGroup(p)!=spaceGroup(chord[0]))) flushCombo();
        if (!pressed) {
            if (pending && p==pending->position && vowel(p) && following==-1 &&
                !(last.mods & ~0x22) && !last.keys[0]) {
                firstTap=p;
                releasedAt=now;
                pending=nullptr;
                return;
            }
            if (pending && p==pending->position) resolve(false); // first up = roll
            else if (pending && p==following) resolve(true);     // nested = shortcut
            else if (pending && active[p].key>=224) resolve(false);
            active[p]={};
            publish();
            return;
        }
        if (pending) {
            bool layerOrModifier = p==leftFn || p==rightFn || base[p/cols][p%cols]>=224;
            if (following==-1 && !layerOrModifier && left(p)!=left(pending->position)) {
                following=p;
                return;
            }
            // Same-hand streaks and a third quick press favor typing.
            resolve(false);
        }
        if (allowMarks && !down[leftFn] && !last.keys[0] &&
            (punctuation(p,last.mods).key || (p==emojiKey && !last.mods))) {
            pressedMark=p;
            markAt=now;
            return;
        }
        if (spaceGroup(p) && !down[leftFn] && !last.mods) {
            if (!members) first=now;
            chord[members++]=p;
            if (members==4) {
                for (int k : chord) consumed[k]=true;
                members=0;
                tap(key(44));
            }
        } else start(p,now);
    }
};
} // namespace knob

#include "../KnobUSB/ChargeApproval.h"
#include <cassert>
#include <cstdio>

int main() {
    using charging::Approval;
    constexpr char token[]="abcdef0123456789abcdef0123456789";
    constexpr char answer[]="123456 abcdef0123456789abcdef0123456789";
    constexpr char start[]="@BEGIN90 abcdef0123456789abcdef0123456789";
    constexpr char pulse[]="@PULSE abcdef0123456789abcdef0123456789";
    Approval a;
    assert(!a.matches(start,"@BEGIN90 ",90) && !a.pulse(pulse));
    assert(!a.ask(token,91,100,23456));
    assert(!a.ask("xyz",80,100,23456));
    assert(!a.ask("Zbcdef0123456789abcdef0123456789",90,100,23456));
    assert(a.ask(token,90,100,23456) && a.code==123456);
    assert(!a.matches(start,"@BEGIN90 ",90));
    assert(!a.ask(token,80,150,23456));
    assert(!a.confirm("000000 abcdef0123456789abcdef0123456789",200));
    assert(!a.confirm(answer,201));
    a.tick(60199,true);
    assert(!a.ask(token,90,60199,23456));
    a.tick(60200,true);
    assert(a.ask(token,90,60200,23456));
    assert(!a.confirm("123456 00000000000000000000000000000000",60201));
    a.tick(120201,true);
    assert(a.ask(token,90,120201,23456));
    a.tick(120202,false);
    assert(!a.confirm(answer,120203) && !a.code && !a.token[0]);
    assert(a.ask(token,90,120204,23456));
    a.tick(180204,true);
    assert(!a.confirm(answer,180204));
    assert(a.ask(token,90,0xfffffff0u,23456));
    assert(a.confirm(answer,0) && !a.code);
    assert(!a.confirm(answer,1) && !a.pulse(pulse));
    assert(!a.matches("@BEGIN abcdef0123456789abcdef0123456789","@BEGIN ",80));
    assert(!a.matches("@BEGIN90 ","@BEGIN90 ",90));
    assert(a.matches(start,"@BEGIN90 ",90));
    a.tick(30000,true);
    assert(!a.matches(start,"@BEGIN90 ",90));
    assert(a.ask(token,80,30001,23456));
    assert(a.confirm(answer,30002));
    assert(a.matches("@PROBE abcdef0123456789abcdef0123456789","@PROBE ",80));
    assert(!a.matches(start,"@BEGIN90 ",90));
    a.phase=Approval::live;
    a.tick(200000,true);
    assert(a.pulse(pulse) && !a.pulse("@PULSE ") && !a.matches(start,"@BEGIN90 ",90));
    a.cancel();
    assert(!a.pulse(pulse) && !a.code && !a.token[0]);
    puts("PASS: one-time LCD confirmation, limits, rejection, expiry, wraparound, disconnect and revocation");
}

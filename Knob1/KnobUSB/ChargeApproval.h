#pragma once
#include "Charging.h"
#include <stdio.h>
#include <string.h>

namespace charging {
// USB confirmation for the public binary. The keyboard displays the code
// locally. Only the requesting monitor knows the 128-bit session token.
// Neither value is stored in flash. This is a presence check on a trusted Mac.
struct Approval {
    static constexpr uint32_t promptMs=60000, grantMs=30000;
    enum Phase { idle, waiting, granted, live };
    Phase phase=idle;
    uint32_t since=0;
    unsigned limit=0,code=0;
    char token[33]{};
    bool cooling=false;

    void cancel() {
        phase=idle;
        limit=code=0;
        memset(token,0,sizeof token);
    }
    void tick(uint32_t now,bool connected) {
        if (cooling && now-since>=promptMs) cooling=false;
        if (!connected || (phase==waiting && now-since>=promptMs) ||
            (phase==granted && now-since>=grantMs)) cancel();
    }
    bool ask(const char *request,unsigned target,uint32_t now,uint32_t random) {
        if (phase!=idle || cooling || (target!=defaultLimit && target!=upperLimit) ||
            strlen(request)!=32 || strspn(request,"0123456789abcdef")!=32) return false;
        memcpy(token,request,sizeof token);
        phase=waiting;
        limit=target;
        code=100000+random%900000;
        since=now;
        return true;
    }
    bool confirm(const char *answer,uint32_t now) {
        if (phase!=waiting) return false;
        char expected[40];
        snprintf(expected,sizeof expected,"%06u %s",code,token);
        if (now-since>=promptMs || strcmp(answer,expected)) {
            cancel();
            cooling=true;
            since=now;
            return false;
        }
        code=0;
        since=now;
        phase=granted;
        return true;
    }
    bool matches(const char *line,const char *prefix,unsigned target) const {
        size_t n=strlen(prefix);
        return phase==granted && limit==target && !strncmp(line,prefix,n) && !strcmp(line+n,token);
    }
    bool pulse(const char *line) const {
        return phase==live && !strncmp(line,"@PULSE ",7) && !strcmp(line+7,token);
    }
};
} // namespace charging

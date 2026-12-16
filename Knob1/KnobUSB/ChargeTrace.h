#pragma once
#include "Charging.h"
#include <stdio.h>
#include <string.h>

namespace charging {
// A single request fetches at most one fixed-size row. No raw bus access.
inline int traceIndex(const char *line) {
    if (strncmp(line,"@TRACE ",7) || strlen(line)!=9 ||
        line[7]<'0' || line[7]>'9' || line[8]<'0' || line[8]>'9') return -1;
    int index=10*(line[7]-'0')+(line[8]-'0');
    return unsigned(index)<History::capacity ? index : -1;
}

inline void formatSample(char *buf,size_t len,const char *prefix,uint32_t ms,const Sample &s) {
    int n=snprintf(buf,len,
        "%s ms=%u flags=%04x phase=%04x source=%04x status=%04x cell=%04x temp=%04x die=%04x amps=%04x input=%04x cfg=%04x,%04x,%04x,%04x,%04x cc=%04x cv=%04x avg=%04x term=%04x fprot=%04x soc=%04x prot=%04x",
        prefix,unsigned(ms),s.details,s.phase,s.source,s.status,s.cell,s.temp,s.die,s.amps,
        s.usbAmps,s.cfg0,s.cfg2,s.cfg3,s.cfg4,s.cfg5,s.cc,s.cv,s.avgAmps,s.term,s.fprot,s.soc,s.prot);
    if (n<0 || size_t(n)>=len) snprintf(buf,len,"Error truncated");
}

inline void formatTrace(char *buf,size_t len,const Guard &guard,unsigned index) {
    if (guard.active() || guard.dirty) {
        snprintf(buf,len,"Trace busy=1");
        return;
    }
    const History &h=guard.history;
    const auto *point=h.get(index);
    char prefix[80];
    snprintf(prefix,sizeof(prefix),"Trace id=%u count=%u index=%u enabled=%u",h.id,h.count,index,unsigned(h.enabled));
    if (point) formatSample(buf,len,prefix,point->ms,point->sample);
    else snprintf(buf,len,"%s",prefix);
}
} // namespace charging

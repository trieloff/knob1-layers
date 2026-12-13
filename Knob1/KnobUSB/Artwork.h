#pragma once
#include "Raster.h"
#include <stdio.h>
#include <initializer_list>

namespace screen {
constexpr Ink tint(unsigned slot) {
    return slot==1 ? sky : slot==2 ? violet : slot==3 ? amber : mint;
}
constexpr const char* deviceName(unsigned slot) {
    return slot==1 ? "MAC" : slot==2 ? "VISION PRO" : slot==3 ? "IPHONE/IPAD" : "USB";
}
struct Artwork : Raster {
    using Raster::Raster;
    void usb(int x,int y,int k) {
        for(int i=0;i<4;i++) box(x-i*k,y+2*i*k,2*i*k+1,2*k,mint);
        box(x-k,y+7*k,2*k+1,20*k,mint);
        stroke(x,y+21*k,x-8*k,y+15*k,2*k,sky);
        box(x-9*k,y+11*k,2*k+1,5*k,sky);
        disc(x-8*k,y+10*k,2*k,sky);
        stroke(x,y+18*k,x+8*k,y+12*k,2*k,blue);
        box(x+7*k,y+7*k,2*k+1,6*k,blue);
        box(x+6*k,y+5*k,5*k,5*k,blue);
        disc(x,y+26*k,4*k,mint);
    }
    void device(unsigned slot,int y) {
        if (y>=end || y+43<=first) return;
        if (!slot) { usb(50,y+5,1); return; }
        if (slot==1) {
            roundBox(26,y+1,48,32,4,sky,blue);
            pill(28,y+3,44,28,2,black);
            roundBox(29,y+4,42,26,2,rgb(0x2353d5),rgb(0x35d5ff));
            for (int i=0;i<42;i++) {
                int h=3+(41-i)*(41-i)/110;
                box(29+i,y+30-h,1,h,mix(rgb(0x5431b7),rgb(0xff579b),i*6));
            }
            pill(45,y+3,10,3,1,black);
            roundBox(19,y+34,62,4,2,white,blue);
            box(44,y+34,12,1,muted);
        } else if (slot==2) {
            // A continuous curved visor with a raised nose bridge.
            for(int j=hi(first,y);j<lo(end,y+42);++j) for(int x=15;x<=84;x++) {
                float u=fabsf(x-49.5f),v=j-y-20.f;
                float dent=u<11 && v>0 ? (11-u)*(11-u)*0.065f : 0;
                float dx=fmaxf(0,u-17.f),dy=v+dent+u*u*.002f;
                float dist=sqrtf(dx*dx+dy*dy);
                Ink reflection=mix(rgb(0x132339),rgb(0x7955eb),int(120-v*11));
                reflection=mix(reflection,pink,int(196-u*6+v*4));
                if (dist>13.0f) reflection=mix(white,violet,int(95+v*9));
                if (dist>15.0f) reflection=mix(violet,rgb(0x493996),int(90+v*9));
                pixels[j-first][x]=mix(black,reflection,int((16.7f-dist)*256));
            }
            pill(28,y+10,12,2,1,rgb(0xffdfff));
            disc(43,y+11,1,white);
        } else {
            roundBox(25,y+1,48,36,5,amber,orange);
            roundBox(27,y+3,44,32,3,rgb(0xff5826),rgb(0x85228a));
            pill(41,y+32,11,1,1,white);
            pill(55,y+6,21,36,4,black);
            roundBox(57,y+8,17,32,4,white,amber);
            roundBox(59,y+10,13,28,2,rgb(0x6829b8),pink);
            pill(63,y+11,5,2,1,black);
            box(63,y+36,5,1,white);
        }
    }
    static Ink spectrum(int v) {
        if (v<64) return mix(mint,sky,4*v);
        if (v<128) return mix(sky,rgb(0x7063ff),4*(v-64));
        if (v<192) return mix(rgb(0x7063ff),pink,4*(v-128));
        return mix(pink,amber,4*(v-192));
    }
    void meter(int y,int percent) {
        // A 300-degree scale. Subpixel ring edges, a dark track and a bright tip.
        if (y+42<first || y-42>=end) return;
        constexpr float sweep=2.617994f;
        int n=hi(percent,0);
        for (int j=hi(first,y-42);j<lo(end,y+43);j++) for (int i=8;i<92;i++) {
            float x=i-49.5f,v=j-y;
            float radius=sqrtf(x*x+v*v);
            if (radius>42.f) continue;
            Ink c=mix(black,rgb(0x132344),int(radius*4));
            if (radius>30.5f) {
                float a=(atan2f(x,-v)+sweep)/(2*sweep);
                int coverage=int((4.8f-fabsf(radius-35.8f))*256);
                if (a>=0 && a<=1) {
                    int shade=int(a*256);
                    Ink ink=spectrum(shade);
                    if (percent>=90) ink=mix(amber,red,shade);
                    int fill=lo(256,hi(0,int((n-a*100)*476)));
                    Ink band=mix(rgb(0x233555),ink,fill);
                    c=mix(c,band,coverage);
                    if (coverage<0) c=mix(c,ink,hi(0,fill/4+coverage/12));
                }
            }
            pixels[j-first][i]=c;
        }
        if (n>0) {
            float a=(n*.02f-1)*sweep;
            int x=int(50+35.8f*sinf(a)),cy=y-int(roundf(35.8f*cosf(a)));
            disc(x,cy,4,percent>=90?red:spectrum(n*256/100));
            disc(x,cy,2,white);
        }
        char pct[8];
        if (percent<0) strcpy(pct,"--");
        else snprintf(pct,sizeof pct,"%d",lo(percent,100));
        int scale=n==100 ? 2 : 3;
        int left=50-((6*int(strlen(pct))-1)*scale+(percent<0?0:12))/2;
        label(y-7*scale/2,pct,white,scale,left);
        if (percent>=0) label(y-3,"%",muted,1,left+6*scale*strlen(pct));
    }
    void arrow(int x,int y,int dx,int dy) {
        pill(x-7,y-7,15,15,4,rgb(0x394765));
        for(int i=-4;i<=4;i++) box(x+i*dx,y+i*dy,2,2,white);
        for(int i=1;i<=3;i++) for (int side : {-1,1})
            box(x+(4-i)*dx+side*i*dy,y+(4-i)*dy+side*i*dx,2,2,white);
    }
    void mouse(int y,unsigned pressed) {
        if (y>=end || y+107<=first) return;
        roundBox(14,y,72,106,34,rgb(0x81a8db),rgb(0x405277));
        roundBox(16,y+2,68,102,32,rgb(0x344c75),rgb(0x101b31));
        // Two curved buttons, separated by the wheel slot.
        for(int j=hi(y+2,first);j<lo(y+50,end);j++) for(int i=16;i<84;i++) {
            if (i==49 || i==50) continue;
            float dx=i-49.5f,dy=fminf(0,j-y-34.f);
            float r=sqrtf(dx*dx+dy*dy);
            bool left=i<50;
            int t=(j-y)*4+int(fabsf(dx)*1.5f);
            Ink ink=left?mix(rgb(0xa6fff4),rgb(0x20b2ec),t):mix(rgb(0xffdd99),rgb(0xff6341),t);
            if (pressed&(left?1:2)) ink=mix(ink,white,170);
            auto &dst=pixels[j-first][i];
            dst=mix(dst,ink,int((33.8f-r)*256));
        }
        box(17,y+50,66,2,black);
        pill(44,y+19,12,27,6,black);
        roundBox(46,y+21,8,23,4,muted,rgb(0x35405d));
        for (int i=0;i<5;i++) box(47,y+24+i*4,6,1,panel);
        label(y+20,";",black,3,24);
        label(y+20,"Q",black,3,61);
        arrow(50,y+63,0,-1);
        arrow(32,y+81,-1,0); arrow(50,y+81,0,1); arrow(68,y+81,1,0);
    }
};
} // namespace screen

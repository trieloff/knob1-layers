#pragma once
#include <stdint.h>
#include <math.h>
#include <string.h>

namespace screen {
// Original five-column bitmap lettering for the narrow portrait display.
constexpr uint8_t glyphs[][5]={
 {126,9,9,9,126},{127,73,73,73,54},{62,65,65,65,34},{127,65,65,34,28},
 {127,73,73,73,65},{127,9,9,9,1},{62,65,73,73,122},{127,8,8,8,127},
 {65,65,127,65,65},{32,64,65,63,1},{127,8,20,34,65},{127,64,64,64,64},
 {127,2,12,2,127},{127,4,8,16,127},{62,65,65,65,62},{127,9,9,9,6},
 {62,65,81,33,94},{127,9,25,41,70},{38,73,73,73,50},{1,1,127,1,1},
 {63,64,64,64,63},{31,32,64,32,31},{63,64,56,64,63},{99,20,8,20,99},
 {3,4,120,4,3},{97,81,73,69,67},
 {62,81,73,69,62},{0,66,127,64,0},{98,81,73,73,70},{34,65,73,73,54},
 {24,20,18,127,16},{39,69,69,69,57},{62,73,73,73,48},{1,113,9,5,3},
 {54,73,73,73,54},{6,73,73,73,62},{8,8,8,8,8},{0,96,96,0,0},
 {35,19,8,100,98},{0,0,0,0,0},{64,64,64,64,64},{8,8,62,8,8},{0,64,54,0,0},
 {0,0,95,0,0},{62,65,93,85,30},{20,127,20,127,20},{36,42,127,42,18},
 {4,2,1,2,4},{54,73,86,32,80},{20,8,62,8,20},{0,28,34,65,0},{0,65,34,28,0},
 {0,64,32,0,0},{0,0,3,0,0},{32,16,8,4,2},{20,20,20,20,20}
};
// The panel accepts RGB565 directly. Paint into the current transfer buffer.
using Ink=uint16_t;
using Row=Ink[100];
constexpr Ink rgb(unsigned hex) {
    return Ink(((hex>>8)&0xf800) | ((hex>>5)&0x07e0) | ((hex>>3)&0x001f));
}
constexpr Ink black=0,white=0xffff,muted=rgb(0x9eafcd),panel=rgb(0x122139),faint=rgb(0x253750);
constexpr Ink sky=rgb(0x46d5ff),mint=rgb(0x4afec6),blue=rgb(0x75aaff),violet=rgb(0xbd91ff),
              amber=rgb(0xffb345),orange=rgb(0xff7837),red=rgb(0xff5467),pink=rgb(0xff68ba);
inline int lo(int a,int b) { return a<b?a:b; }
inline int hi(int a,int b) { return a>b?a:b; }
inline Ink mix(Ink a,Ink b,int t) {
    if (t<=0) return a;
    if (t>=256) return b;
    unsigned s=256-t;
    return Ink(((((a&0xf800)*s+(b&0xf800)*t+0x40000)>>8)&0xf800) |
               ((((a&0x07e0)*s+(b&0x07e0)*t+0x1000)>>8)&0x07e0) |
                (((a&31)*s+(b&31)*t+128)>>8));
}
struct Raster {
    Row* pixels;
    int first,end;
    Raster(Row* buffer,int top,int rows):pixels(buffer),first(top),end(top+rows) {}
    void clear() { memset(pixels,0,(end-first)*sizeof(Row)); }
    void box(int x,int y,int w,int h,Ink c) {
        if (x<0 || x+w>100) return;
        int stop=lo(end,y+h);
        for (int j=hi(first,y);j<stop;j++) {
            auto* p=pixels[j-first]+x;
            for (int i=0;i<w;i++) p[i]=c;
        }
    }
    void roundBox(int x,int y,int w,int h,int radius,Ink top,Ink bottom) {
        if (x<0 || x+w>100 || h<=0 || y>=end || y+h<=first) return;
        int stop=lo(end,y+h),r=lo(radius,lo(w,h)/2);
        for (int j=hi(first,y);j<stop;j++) {
            auto* line=pixels[j-first]+x;
            Ink c=top==bottom?top:mix(top,bottom,256*(j-y)/hi(h-1,1));
            int dy=hi(0,r-lo(j-y,y+h-1-j));
            for(int i=0;i<w;i++) {
                int dx=hi(0,r-lo(i,w-1-i));
                if (!dx || !dy) { line[i]=c; continue; }
                float px=dx-.5f,py=dy-.5f;
                line[i]=mix(line[i],c,int(256*(r+.5f-sqrtf(px*px+py*py))));
            }
        }
    }
    void pill(int x,int y,int w,int h,int radius,Ink c) { roundBox(x,y,w,h,radius,c,c); }
    void disc(int x,int y,int radius,Ink c) { pill(x-radius,y-radius,2*radius+1,2*radius+1,radius+1,c); }
    void stroke(int x,int y,int u,int v,int width,Ink ink) {
        int n=hi(abs(u-x),abs(v-y));
        if (!n || hi(y,v)+width<first || lo(y,v)-width>=end) return;
        for(int i=0;i<=n;++i)
            box(x+(i*(u-x))/n-width/2,y+(i*(v-y))/n-width/2,width,width,ink);
    }
    void label(int y,const char* s,Ink c,int scale=1,int x=-1) {
        if (y>=end || y+7*scale<=first) return;
        int n=strlen(s);
        if (x<0) x=(100-(6*n-1)*scale)/2;
        for (;*s;s++,x+=6*scale) {
            char a=*s;
            if (a>='a' && a<='z') a-=32;
            int k=a>='A' && a<='Z' ? a-'A' : a>='0' && a<='9' ? 26+a-'0' :
                  a=='-' ? 36 : a=='.' ? 37 : a=='%' ? 38 : a=='_' ? 40 : a=='+' ? 41 : a==';' ? 42 : 39;
            const char *symbols="!@#$^&*(),'/=";
            const char *extra=strchr(symbols,a);
            if (extra) k=43+int(extra-symbols);
            for (int i=0;i<5;i++) for (int j=0;j<7;j++)
                if (glyphs[k][i]&(1<<j)) box(x+i*scale,y+j*scale,scale,scale,c);
        }
    }
};
} // namespace screen

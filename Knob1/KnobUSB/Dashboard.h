#pragma once
#include "Layout.h"
#include "Artwork.h"
#include "EmojiArt.h"
#include "Radio.h"
#include "Charging.h"
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <math.h>
#include <initializer_list>

struct Feed {
    char model[25]{};
    int percent=-1;
    char state[12]{};
    // A small fixed protocol. No commands and no text from prompts or replies.
    bool parse(const char *line) {
        Feed f;
        int n=0;
        if (sscanf(line,"@BB1|%24[A-Za-z0-9._ -]|%4d|%11[A-Z]%n",f.model,&f.percent,f.state,&n)!=3 ||
            !n || line[n] || f.percent< -1 || f.percent>100) return false;
        *this=f;
        return true;
    }
};
struct Dashboard {
    Feed feed{};
    int battery=-1,radio=0;
    uint8_t mouseButtons=0;
    knob::Layer layer=knob::Layer::base;
    bool wired=false,dim=false,sleep=false;
    uint8_t digits=0,seconds=0;
    bool linked=false,switching=false;
    unsigned slot=1;
    charging::State charge=charging::off;
    bool checked=false,offPage=false;
    int chargeWhy=0,chargeLeft=0;
    unsigned chargeCode=0,chargeLimit=0,codeSeconds=0;
};

namespace screen {
struct Canvas : Artwork {
    using Artwork::Artwork;
    void emojiIcon(int id,int x,int y) {
        for(int j=hi(first,y);j<lo(end,y+24);j++)
            memcpy(pixels[j-first]+x,emojiArt[id][j-y],24*sizeof(Ink));
    }
    void emojiGuide() {
        label(49,"EMOJI",violet,2);
        const char* names="AOEUHTNS";
        for (int i=0;i<8;i++) {
            int y=72+32*(i%4);
            char text[]={names[i],0};
            int x=i<4?10:53;
            label(y+5,text,i<4?sky:violet,2,x);
            emojiIcon(i,x+13,y);
        }
        box(12,200,76,1,faint);
        emojiIcon(9,38,207);
        emojiIcon(8,10,235);
        emojiIcon(10,38,235);
        emojiIcon(11,66,235);
        label(270,"SPACE EXITS",muted);
    }
    void numberGuide() {
        label(50,"NUMPAD",blue,2);
        for (int row=0;row<3;row++) for (int col=0;col<5;col++) {
            int x=9+16*col+(col>=3 ? 3 : 0),y=80+49*row;
            auto pad=knob::numpad[row][col];
            char output[]={pad.output,0},letter[]={pad.dvorak,0};
            bool home=pad.output=='5';
            roundBox(x,y,15,46,3,home ? rgb(0x104436) : panel,rgb(0x0c1424));
            label(y+6,output,home ? mint : col<3 ? white : amber,2,x+3);
            if (home) box(x+4,y+24,7,2,mint);
            label(y+32,letter,home ? mint : blue,1,x+5);
        }
        pill(9,227,82,33,6,panel);
        label(240,"SPACE",blue,1,21);
        label(236,"0",white,2,66);
    }
    static bool busy(const Dashboard& d) {
        return d.charge==charging::checking || d.charge==charging::trial || d.charge==charging::running;
    }
    void battery(const Dashboard& d) {
        char pct[10];
        if (d.battery<0) strcpy(pct,"--");
        else snprintf(pct,sizeof pct,"%d%%",lo(100,d.battery));
        unsigned link=d.radio==RADIO_OFF?0:d.slot;
        char route[8];
        if (link) snprintf(route,sizeof route,"F%u",link%10);
        else strcpy(route,"USB");
        label(28,route,tint(link),1,19);
        label(28,pct,white,1,62-6*strlen(pct));
        Ink charge=busy(d)?amber:d.battery<15?red:mint;
        pill(64,26,16,11,3,charge);
        box(80,29,2,5,charge);
        pill(65,27,14,9,2,black);
        if (d.battery>0) box(66,28,(lo(100,d.battery)*12+99)/100,7,charge);
    }
    void chargeLabel(const Dashboard& d,int y) {
        char msg[24];
        switch (d.charge) {
        case charging::trial: snprintf(msg,sizeof msg,"TEST %d S",d.chargeLeft); break;
        case charging::running: snprintf(msg,sizeof msg,"CHG %d MIN",d.chargeLeft); break;
        case charging::checking: strcpy(msg,"CHECKING"); break;
        case charging::fault:
            if (d.chargeWhy==charging::lowCurrent) strcpy(msg,"LOW CURRENT 14");
            else if (d.chargeWhy==charging::sampleTimeout) strcpy(msg,"SAMPLE GAP 20");
            else snprintf(msg,sizeof msg,"CHG ERROR %d",d.chargeWhy);
            break;
        case charging::complete:
            if (d.chargeWhy==charging::taper) strcpy(msg,"TAPER STOP");
            else strcpy(msg,d.chargeWhy?"CHARGE LIMIT":"CHARGE DONE");
            break;
        default: strcpy(msg,d.checked?"60 MIN SESSION":"30 SEC TEST"); break;
        }
        label(y,msg,d.charge==charging::fault?red:amber);
    }
    void slotLine(unsigned slot,int y,bool selected) {
        Ink ink=tint(slot);
        if (selected) pill(9,y-4,82,15,4,mix(black,ink,52));
        char key[]={'F',char('0'+slot),0};
        label(y,key,ink,1,11);
        label(y,deviceName(slot),white,1,25);
    }
    void mouseGuide(const Dashboard &d) {
        mouse(46,d.mouseButtons);
        for (unsigned i=1;i<=3;i++) slotLine(i,164+17*(i-1),d.slot==i);
        const char* keys[]={"F10","F11","F12"};
        const char* actions[]={"PAIR","LINK","USB"};
        for (int i=0;i<3;i++) {
            int x=9+i*28;
            pill(x,215,26,14,3,panel);
            label(219,keys[i],sky,1,x+5);
            label(233,actions[i],white,1,x+(i==2?5:2));
        }
        if (!d.wired) label(261,"RIGHT FP EXIT",muted);
        else if (busy(d) || d.charge==charging::fault ||
                 (d.charge==charging::complete && d.chargeWhy)) {
            chargeLabel(d,251);
            if (busy(d)) label(268,"F9 STOP",white);
        } else {
            label(251,"HOLD F9",amber);
            label(268,d.checked?"60 MIN CHG":"30 S TEST",white);
        }
    }
    void bluetoothGuide(const Dashboard& d) {
        char buf[24];
        Ink color=tint(d.slot);
        device(d.slot,48);
        snprintf(buf,sizeof buf,"F%u %s",d.slot%10,deviceName(d.slot));
        label(99,buf,color);
        if (d.switching) {
            label(135,"SWITCH",white,2);
            label(178,"RESTARTING",color);
            return;
        }
        if (d.linked) {
            label(130,"LINKED",mint,2);
            stroke(37,177,46,186,4,mint); stroke(46,186,63,167,4,mint);
            if (d.wired) { label(224,"BACK TO USB",muted); label(244,"LEFT FP + F12",white); }
            return;
        }
        if (d.radio==RADIO_REPLACE) {
            label(125,"SAVED",amber,2);
            label(158,"REPLACE BOND",white);
            label(173,"THIS SLOT ONLY",muted);
            pill(9,193,82,22,5,panel);
            label(201,"LEFT FP + DEL",amber);
            label(258,"ESC CANCEL",white);
            return;
        }
        if (d.radio==RADIO_PAIR) {
            label(121,"PAIR",white,2);
            label(150,"IN BLUETOOTH",muted);
            label(164,"SELECT",white);
            roundBox(9,179,82,34,6,mix(black,color,76),panel);
            label(186,"KNOB.1",white);
            label(198,slot_name(d.slot)+7,color);
        } else if (d.radio==RADIO_PIN) {
            label(121,"PIN",white,2);
            label(151,"TYPE 6 DIGITS",white);
            label(166,"ON NUMBER ROW",muted);
            for (int i=0;i<6;i++) disc(17+13*i,188,4,i<d.digits?color:faint);
            label(206,"PRESS RETURN",white);
        } else if (d.radio==RADIO_VERIFY || d.radio==RADIO_INIT) {
            label(128,"LINKING",white,2);
            label(177,"PLEASE WAIT",muted);
        } else if (d.radio==RADIO_WAIT) {
            label(121,"WAITING",white,2);
            for (unsigned i=1;i<=3;i++) slotLine(i,153+17*(i-1),d.slot==i);
            label(210,"F10 PAIR",amber);
        } else {
            label(126,d.radio==RADIO_TIMEOUT?"TIME UP":"ERROR",red,2);
            if (d.radio==RADIO_FAULT) label(169,"F10 PAIR",amber);
            if (d.wired) label(198,"BACK TO USB",white);
        }
        if (d.seconds && (d.wired || d.radio==RADIO_PIN || d.radio==RADIO_PAIR)) {
            bool fallback=d.radio==RADIO_WAIT || d.radio==RADIO_VERIFY || d.radio==RADIO_INIT;
            int total=fallback?20:90;
            snprintf(buf,sizeof buf,fallback?"USB IN %u S":"%u S",unsigned(d.seconds));
            label(230,buf,fallback?amber:color);
            pill(14,244,72,4,2,faint);
            pill(14,244,(72*lo(total,d.seconds)+total-1)/total,4,2,fallback?amber:color);
        }
        if (d.wired) label(264,"ESC  USB",muted);
    }
    void offGuide(const Dashboard& d) {
        label(57,"OFF",muted,2);
        char pct[8];
        if (d.battery>=0) {
            snprintf(pct,sizeof pct,"%d%%",lo(d.battery,100));
            label(95,pct,mint,3);
            pill(14,134,72,5,2,faint);
            pill(14,134,lo(100,d.battery)*72/100,5,2,busy(d)?amber:mint);
        }
        if (busy(d) || d.charge==charging::fault || (d.charge==charging::complete && d.chargeWhy))
            chargeLabel(d,164);
        else label(164,d.checked ? "60 MIN SESSION" : "30 SEC TEST",amber);
        if (busy(d)) label(206,"F9 STOP",white);
        else if (d.charge!=charging::fault) {
            label(191,"HOLD 2 SEC",muted);
            label(213,"RIGHT FP + F9",white);
        }
        label(262,"SWITCH ON",muted);
    }
    void homeGuide(const Dashboard& d) {
        unsigned link=d.radio==RADIO_LINK?d.slot:0;
        bool has=d.feed.model[0];
        if (has) {
            char top[25],bottom[25]={};
            strcpy(top,d.feed.model);
            char *split=strchr(top+1,'-');
            if (split) split=strchr(split+1,'-');
            if (strlen(top)>13 && (!split || split>top+13)) split=top+13;
            if (split) { strcpy(bottom,split+(*split=='-')); *split=0; }
            label(bottom[0]?54:62,top,white,strlen(top)<=7 ? 2 : 1);
            if (bottom[0]) { bottom[13]=0; label(76,bottom,sky); }
            meter(137,d.feed.percent);
            if (busy(d) || d.charge==charging::fault ||
                (d.wired && d.chargeWhy==charging::taper)) chargeLabel(d,186);
            else label(186,d.feed.state,!strcmp(d.feed.state,"ACTIVE")?mint:muted);
            device(link,211);
            label(264,busy(d)?"F9 STOP":deviceName(link),busy(d)?amber:tint(link));
        } else {
            device(link,79);
            const char *name=deviceName(link);
            label(136,name,white,strlen(name)<=7?2:1);
            if (link) label(171,"LINKED",tint(link));
            if (busy(d) || d.charge==charging::fault ||
                (d.wired && d.chargeWhy==charging::taper)) chargeLabel(d,198);
            if (busy(d) && !link) label(171,"F9 STOP",amber);
            // Folded ribbons on the disconnected host view.
            if (first>268 || end<=215) return;
            for (int i=0;i<78;i++) {
                float x=(i-39)*.07f;
                for (int j=0;j<7;j++) {
                    int y=230+4*j+int((13-j)*sinf(x+.35f*j));
                    box(11+i,y,1,2,mix(black,spectrum(3*i+3*j),238-j*21));
                }
            }
        }
    }
    void confirmCharge(const Dashboard& d) {
        char text[20];
        label(58,"USB CHARGE",amber);
        snprintf(text,sizeof text,"%u%%",d.chargeLimit);
        label(80,text,white,2);
        label(112,"CODE FOR MAC",muted);
        roundBox(10,130,80,38,7,mix(black,amber,65),panel);
        snprintf(text,sizeof text,"%06u",d.chargeCode);
        label(142,text,white,2);
        snprintf(text,sizeof text,"%u S",d.codeSeconds);
        label(184,text,amber);
        label(213,"STAY NEARBY",white);
        label(247,"F9 CANCEL",muted);
    }
    void draw(const Dashboard& d) {
        clear();
        if (d.sleep) return;
        battery(d);
        if (d.chargeCode && d.charge==charging::off) confirmCharge(d);
        else if (d.offPage) offGuide(d);
        else if (d.switching || (d.radio!=RADIO_OFF && d.radio!=RADIO_LINK) ||
                 (d.linked && d.layer==knob::Layer::base)) bluetoothGuide(d);
        else if (d.layer==knob::Layer::emoji) emojiGuide();
        else if (d.layer==knob::Layer::numbers) numberGuide();
        else if (d.layer==knob::Layer::mouse) mouseGuide(d);
        else homeGuide(d);
    }
};
} // namespace screen

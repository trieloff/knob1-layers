(()=>{var cc=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,s=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=i[e.charCodeAt(r++)],c=i[e.charCodeAt(r++)],l=i[e.charCodeAt(r++)],h=i[e.charCodeAt(r++)];s[a++]=o<<2|c>>4,s[a++]=c<<4|l>>2,s[a++]=l<<6|h}return s}})();var Hu=Array.from({length:12},(i,t)=>"F"+(t+1)),Gu=[["esc",...Hu,"del"],["`",..."1234567890[]","backspace"],["tab",..."',.PYFGCRL/=\\"],["caps",..."AOEUIDHTNS-","return"],["shift",...";QJKXBMWVZ","shift","\u2191"],["ctrl","FP","alt","cmd",null,null,"Space",null,null,"ctrl","FP","\u2190","\u2193","\u2192"]],Wu=[{0:1.5,13:1.5},{13:2},{0:1.75,13:1.25},{0:2,12:2},{0:2.25,11:1.75},{3:1.25,6:6.25,10:1.5}],Xu=Object.fromEntries([..."`1234567890[]',./=\\-;"].map((i,t)=>[i,'~!@#$%^&*(){}"<>?+|_:'[t]])),qu={U:"F",H:"J",F:"U",J:"H"},Yu={A:"Left Control",O:"Left Option",E:"Left Command",U:"Left Shift",H:"Right Shift",T:"Right Command",N:"Left Option",S:"Right Control"},Zu={A:"\xE4",O:"\xF6",E:"\u20AC",U:"\xFC","`":"\u2E3A","'":"\xAB",",":"\xBB",".":"\u2026","-":"\u2014","/":"?"},hc={ctrl:"Control",alt:"Option",cmd:"Command",esc:"Escape",del:"Forward delete",backspace:"Backspace",tab:"Tab",caps:"Caps Lock",return:"Return",shift:"Shift","\u2190":"Left arrow","\u2192":"Right arrow","\u2193":"Down arrow","\u2191":"Up arrow"},Ju={A:["\u{1F609}","Wink"],O:["\u{1F680}","Rocket"],E:["\u{1F600}","Grinning face"],U:["\u{1F44D}","Thumbs up"],H:["\u{1F64F}","Folded hands"],T:["\u{1F440}","Eyes"],N:["\u2705","Check mark"],S:["\u{1F9F5}","Thread"],"\u2190":["\u{1F448}","Pointing left"],"\u2191":["\u{1F446}","Pointing up"],"\u2193":["\u{1F447}","Pointing down"],"\u2192":["\u{1F449}","Pointing right"]},$u=["789/*","456-+","123=."],uc={10:["Pair","Pair device"],11:["Link","Reconnect device"],12:["USB","Switch to USB"]},Ku={"0-1":["Mac","Slot 1 \xB7 Mac"],"0-2":["Vision","Slot 2 \xB7 Vision Pro"],"0-3":["iOS","Slot 3 \xB7 iPhone / iPad"],"0-9":["Charge","Charging control"],"4-1":["L","Left click"],"4-2":["R","Right click"],"4-12":["\u2191","Move up"],"5-11":["\u2190","Move left"],"5-12":["\u2193","Move down"],"5-13":["\u2192","Move right"]},Ai=Gu.flatMap((i,t)=>{let e=-8;return i.flatMap((n,s)=>{if(!n)return[];let r=t+"-"+s,a=Wu[t][s]||1,o=qu[n]||(r==="5-9"?"alt":n),c="\u2190\u2193\u2191\u2192".includes(n),l={id:r,r:t,c:s,base:n,cap:o,width:a,x:e+a/2,z:t-2.5,shift:Xu[n],hold:Yu[n],double:Zu[n],emoji:Ju[n],arrow:c,homing:n==="U"||n==="H"||n==="\u2191",accent:c||n==="esc",fp:r==="5-1"?"num":r==="5-10"?"mouse":null,pad:r==="5-6"?"0":s>=6?$u[t-2]?.[s-6]:void 0,transport:t===0&&uc[s],mouse:Ku[r]||t===0&&uc[s]};return e+=a,l})}),_o={base:"Dvorak",num:"Numpad",mouse:"Mouse",emoji:"Emoji"};function Ci(i,t){return t==="emoji"&&i.emoji?{text:i.emoji[0],kind:"emoji",lit:!0}:t==="num"&&i.pad?{text:i.pad,kind:"pad",lit:!0}:t==="num"&&i.transport?{text:i.transport[0],kind:"transport",lit:!1}:t==="mouse"&&i.mouse?{text:i.mouse[0],kind:"mouse",lit:!0}:{text:i.cap,kind:"base",lit:!1}}function dc(i,t){if(t==="emoji"){if(!i.emoji)return["Exit Emoji","This press returns to Dvorak without typing"];let r=i.cap===i.base?i.base:i.cap+" cap \u2192 "+i.base;return[i.emoji[0]+"  "+i.emoji[1],r+" \xB7 Tap again to repeat"]}if(t==="base"&&i.id==="4-6")return["B \xB7 Double-tap for Emoji","Hold for the emoji palette (Control + Command + Space)"];if(i.fp)return i.fp==="num"?["Left FP \xB7 Numpad",t==="num"?"Click to return":"Click to toggle or hold to preview"]:["Right FP \xB7 Mouse",t==="mouse"?"Click to return":"Click to switch layers"];let e=Ci(i,t),n=i.cap===i.base?i.base:i.base+" on the "+i.cap+" cap";if(e.kind==="pad")return["Numpad  "+i.pad,n+(i.pad==="5"?" \xB7 Right homing bump":"")];if(e.kind==="mouse"||e.kind==="transport"){let[,r]=i.mouse,a=i.id==="0-9"?" \xB7 Hold 2 s to start, tap to stop":i.arrow?" \xB7 Hold to accelerate":i.id==="4-1"?" \xB7 Hold to drag":"";return[r,(hc[i.base]||i.base)+a]}let s=[];return i.hold&&s.push("Hold for "+i.hold),t==="base"&&i.double&&s.push(i.id==="1-0"?"Double-tap grave for \u2E3A via BetterTouchTool":"Double-tap for "+i.double),i.shift&&s.push(i.id==="1-0"?"Shift + grave for ~":"Shift for "+i.shift),i.base==="Space"&&t==="base"&&s.push("Also ; Q J K or M W V Z together"),i.id==="5-9"?["Right Control","Printed Alt \xB7 Mapped to Control"]:i.cap!==i.base?[i.cap+" cap  \u2192  "+i.base,s.join(" \xB7 ")||"macOS Dvorak"]:[i.id==="1-0"?"Grave ("+i.base+")":hc[i.base]||i.base,s.join(i.id==="1-0"?`
`:" \xB7 ")]}var pr=class{current="base";prior="base";lastB=null;pressKey(t,e,n){let s=this.current,r=this.lastB;return this.lastB=null,s==="emoji"?t.emoji||this.select("base"):s==="base"&&t.id==="4-6"&&n-e<300?r!==null&&e-r<=360?this.select("emoji"):this.lastB=n:t.fp&&this.tap(t.fp),s!==this.current}select(t){this.lastB=null,this.prior=t==="num"&&this.current==="mouse"?"mouse":"base",this.current=t}tap(t){this.select(this.current===t?t==="num"?this.prior:"base":t)}};var pe=i=>document.querySelector(i),Qu=i=>i.map(t=>t.toString(16).padStart(2,"0")).join(" "),fc=i=>i>=128?i-256:i,ju="AXJE.UIDCHTNMBRL'POYGK,QF;",td={40:"Return",41:"Esc",42:"Backspace",43:"Tab",44:"Space",45:"[",46:"]",47:"/",48:"=",49:"\\",51:"S",52:"-",53:"`",54:"W",55:"V",56:"Z",57:"Caps",76:"Del",79:"\u2192",80:"\u2190",81:"\u2193",82:"\u2191",84:"/",85:"*",86:"-",87:"+",99:".",103:"="};function ed(i){return i<30?ju[i-4]:i<40?(i-29)%10:i>=58&&i<=69?"F"+(i-57):i>=104&&i<=115?"F"+(i-91):td[i]||"Key "+i}function nd([i,t,e,n,...s]){if(i===4)return t===233?"Volume up":"Volume down";if(i===2)return t?["","Left click","Right click","Both buttons"][t]:"Pointer "+fc(e)+", "+fc(n);let a=["\u2303","\u21E7","\u2325","\u2318","\u2303","\u21E7","\u2325","\u2318"].filter((o,c)=>t&1<<c).join("")+[n,...s].filter(Boolean).map(ed).join(" ");if(t===2&&n===47&&(a+=" \xB7 ?"),n>=104&&(t===3&&n<112||t===9&&n<108)){let o="AOEUHTNS\u2190\u2191\u2193\u2192"[n-104+(t===9?8:0)];a+=" \xB7 "+Ai.find(c=>c.base===o).emoji[0]}return a}function id(i,t){let e=i.createImageData(100,310);for(let n=0;n<t.length;n+=2){let s=t[n]<<8|t[n+1];e.data[2*n]=(s>>11)*255/31,e.data[2*n+1]=(s>>5&63)*255/63,e.data[2*n+2]=(s&31)*255/31,e.data[2*n+3]=255}i.putImageData(e,0,0)}var mr=class{worker=null;ready=!1;lights=null;constructor(t){this.update=t,this.lcd=document.createElement("canvas"),this.lcd.width=100,this.lcd.height=310,this.context=this.lcd.getContext("2d"),pe("#firmware").onclick=()=>this.worker?this.stop():this.start(),pe("#sample").onchange=e=>this.send("sample",{percent:Number(e.target.value)}),pe("#reboot").onclick=()=>{this.stop(),this.start()},location.hash!=="#preview"&&this.start()}start(){pe("#firmware").setAttribute("aria-pressed","true"),pe("#firmware span").textContent="Stop firmware",pe("#telemetry").hidden=!1,pe("#signal").textContent="Starting ESP32-S3",pe("#packet").textContent="",pe("#processor").textContent="",pe("#sample").selectedIndex=0,this.context.clearRect(0,0,100,310);try{let t=URL.createObjectURL(new Blob([`(()=>{function _(e){let t=[],n=new Map,o={compiled:0,failed:0,released:0,compileMs:0,bytes:0,liveBytes:0,peakBytes:0,peakModules:0};return{stats:o,imports:{host_jit_compile(s,r){let l=performance.now();try{let a=e(),c=new Uint8Array(a.memory.buffer,s,r).slice(),h=new WebAssembly.Module(c),g=new WebAssembly.Instance(h,{env:{memory:a.memory,table:a.__indirect_function_table}}),w=t.length?t.pop():a.__indirect_function_table.grow(1);return a.__indirect_function_table.set(w,g.exports.run),n.set(w,r),o.compiled++,o.bytes+=r,o.liveBytes+=r,o.peakBytes=Math.max(o.peakBytes,o.liveBytes),o.peakModules=Math.max(o.peakModules,n.size),w}catch(a){return o.failed++,console.warn("[jit] compilation failed; interpreting block:",a),0}finally{o.compileMs+=performance.now()-l}},host_jit_release(s){let r=n.get(s);r!==void 0&&(n.delete(s),o.liveBytes-=r,e().__indirect_function_table.set(s,null),t.push(s),o.released++)}}}}var U=Array.from({length:12},(e,t)=>"F"+(t+1)),F=[["esc",...U,"del"],["\`",..."1234567890[]","backspace"],["tab",..."',.PYFGCRL/=\\\\"],["caps",..."AOEUIDHTNS-","return"],["shift",...";QJKXBMWVZ","shift","\\u2191"],["ctrl","FP","alt","cmd",null,null,"Space",null,null,"ctrl","FP","\\u2190","\\u2193","\\u2192"]],D=[{0:1.5,13:1.5},{13:2},{0:1.75,13:1.25},{0:2,12:2},{0:2.25,11:1.75},{3:1.25,6:6.25,10:1.5}],O=Object.fromEntries([..."\`1234567890[]',./=\\\\-;"].map((e,t)=>[e,'~!@#$%^&*(){}"<>?+|_:'[t]])),N={U:"F",H:"J",F:"U",J:"H"},J={A:"Left Control",O:"Left Option",E:"Left Command",U:"Left Shift",H:"Right Shift",T:"Right Command",N:"Left Option",S:"Right Control"},W={A:"\\xE4",O:"\\xF6",E:"\\u20AC",U:"\\xFC","\`":"\\u2E3A","'":"\\xAB",",":"\\xBB",".":"\\u2026","-":"\\u2014","/":"?"};var V={A:["\\u{1F609}","Wink"],O:["\\u{1F680}","Rocket"],E:["\\u{1F600}","Grinning face"],U:["\\u{1F44D}","Thumbs up"],H:["\\u{1F64F}","Folded hands"],T:["\\u{1F440}","Eyes"],N:["\\u2705","Check mark"],S:["\\u{1F9F5}","Thread"],"\\u2190":["\\u{1F448}","Pointing left"],"\\u2191":["\\u{1F446}","Pointing up"],"\\u2193":["\\u{1F447}","Pointing down"],"\\u2192":["\\u{1F449}","Pointing right"]},G=["789/*","456-+","123=."],x={10:["Pair","Pair device"],11:["Link","Reconnect device"],12:["USB","Switch to USB"]},z={"0-1":["Mac","Slot 1 \\xB7 Mac"],"0-2":["Vision","Slot 2 \\xB7 Vision Pro"],"0-3":["iOS","Slot 3 \\xB7 iPhone / iPad"],"0-9":["Charge","Charging control"],"4-1":["L","Left click"],"4-2":["R","Right click"],"4-12":["\\u2191","Move up"],"5-11":["\\u2190","Move left"],"5-12":["\\u2193","Move down"],"5-13":["\\u2192","Move right"]},A=F.flatMap((e,t)=>{let n=-8;return e.flatMap((o,s)=>{if(!o)return[];let r=t+"-"+s,l=D[t][s]||1,a=N[o]||(r==="5-9"?"alt":o),c="\\u2190\\u2193\\u2191\\u2192".includes(o),h={id:r,r:t,c:s,base:o,cap:a,width:l,x:n+l/2,z:t-2.5,shift:O[o],hold:J[o],double:W[o],emoji:V[o],arrow:c,homing:o==="U"||o==="H"||o==="\\u2191",accent:c||o==="esc",fp:r==="5-1"?"num":r==="5-10"?"mouse":null,pad:r==="5-6"?"0":s>=6?G[t-2]?.[s-6]:void 0,transport:t===0&&x[s],mouse:z[r]||t===0&&x[s]};return n+=l,h})});var u=71,P=80,M=62,I=76,K=39,p=new Set,i,y=0,b,S,E="base",j=[],B=(e,t)=>new Uint8Array(i.memory.buffer,e,t),Q=_(()=>i);function Z(e,t){j.push(Array.from(B(e,t)))}function L(){let e=B(i.lights(),48),t=[];for(let{r:n,c:o}of A){let s=n<4?4*o+3-n:n===4?66+4*(o&&o+1):65+4*o,r=+(s>=64),l=s-r*63,a=l%4*48+(l>>2),c=r*24+(a>>3);(e[c]|e[c+2]|e[c+4])&1<<a%8&&t.push(14*n+o)}return t}function d(e=L()){return{0:"base",16:"num",13:"mouse",12:"emoji"}[e.length]}function C(e=""){let t=L(),n=d(t);n&&(E=n);let o=y!==i.frame()?B(i.pixels(),62e3).slice():null;y=i.frame(),postMessage({ready:!0,mode:n,lit:t,pixels:o,frame:y,reports:j,note:e,insns:i.insns()}),j=[]}async function X(e){postMessage({stage:"Loading ESP32-S3"});let t=typeof e=="string"?await fetch(e):new Response(e);if(!t.ok)throw Error("Missing emulator");let n=await t.arrayBuffer(),o=new Uint8Array(n)[0]===31?await new Response(new Response(n).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():n;if(i=(await WebAssembly.instantiate(o,{env:{...Q.imports,report:Z}})).instance.exports,postMessage({stage:"Booting Layers 0.2.25"}),i.idle(4e3),postMessage({stage:"Connecting virtual USB"}),i.connect(),i.run(360),!i.frame())throw Error("LCD did not start");C()}function m(e,t){p.has(e)!==t&&(t?p.add(e):p.delete(e),i.key(e,t),i.run(18))}function f(e){m(e,!0),m(e,!1)}function R(e){d()!==e&&(p.has(u)&&m(u,!1),i.run(24),d()==="emoji"&&f(I),d()==="mouse"&&f(P),e==="num"&&m(u,!0),e==="mouse"&&f(P),e==="emoji"&&(i.run(180),f(M),f(M)))}function Y(e,t){let n=2+2*e;for(let o=0;o<Math.min(12,Math.abs(t));++o)for(let s of t>0?[2,0,1,3]:[1,0,2,3])i.dials(255^(3^s)<<n),i.run(10)}function H(){i.run(20),S-=20,C(),S>0&&(b=setTimeout(H,0))}function $({action:e,pos:t,down:n,target:o,ticks:s,index:r,percent:l}){clearTimeout(b);let a="",c=d()||E;e==="select"?R(o):e==="turn"?Y(r,s):e==="sample"?(R("base"),i.sample(l),a="Sample bb status \\xB7 "+l+"%"):n!==!1&&(c==="mouse"&&[1,2,3,9].includes(t)||["mouse","num"].includes(c)&&[10,11,12].includes(t))?a=t===9?"Charger unavailable":"Virtual USB only":e==="edge"?m(t,n):t===u&&c!=="emoji"?m(u,!p.has(u)):f(t),C(a),S=Array.from(p).some(g=>g!==u)?2500:200,b=setTimeout(H,e==="tap"&&(t===M||t===K)&&c==="base"?330:0)}function v(e){clearTimeout(b),postMessage({error:String(e)})}var T;self.onmessage=({data:e})=>{e.action==="boot"?T=X(e.source).catch(v):T.then(()=>{i&&$(e)}).catch(v)};self.onerror=e=>v(e);})();
`],{type:"text/javascript"})),e=this.worker=new Worker(t);URL.revokeObjectURL(t),e.onmessage=({data:s})=>{e===this.worker&&this.receive(s)},e.onerror=()=>{e===this.worker&&this.stop(!0)};let n=window.firmwareEmbedded?Uint8Array.from(atob(window.firmwareEmbedded),s=>s.charCodeAt(0)):new URL("./esp32s3.wasm.gz?v=ad9a4dc406a8",location.href).href;e.postMessage({action:"boot",source:n})}catch{this.stop(!0)}}stop(t=!1){this.worker?.terminate(),this.worker=this.lights=null,this.ready=!1,pe("#firmware").setAttribute("aria-pressed","false"),pe("#firmware span").textContent=t?"Retry firmware":"Run firmware",pe("#telemetry").hidden=!t,pe("#signal").textContent=t?"Couldn\u2019t start emulator":"",pe("#packet").textContent="",pe("#machine-info").hidden=!0,pe("#processor").textContent="",this.update("base",null)}send(t,e){this.worker?.postMessage({action:t,...e})}key(t,e){this.send(e===void 0?"tap":"edge",{pos:t.r*14+t.c,down:e})}receive({error:t,stage:e,reports:n,pixels:s,lit:r,mode:a,insns:o,note:c,frame:l}){let h=pe("#signal"),u=pe("#packet");if(t)return this.stop(!0);if(e){h.textContent=e;return}this.ready||(this.ready=!0,pe("#machine-info").hidden=!1,h.textContent="ESP32-S3 \xB7 0.2.25",u.textContent="Click a key for USB output"),pe("#processor").textContent=(o/1e6).toFixed(1)+"M instructions \xB7 LCD frame "+l;let d=n.filter(x=>x.slice(1).some(Boolean)),f=d.filter(x=>x[0]!==1||x[3]).at(-1)||d.at(-1);c?(h.textContent=c,u.textContent=""):f&&(h.textContent=nd(f),u.textContent="HID "+Qu(f));let g=a&&this.lights?.join()!==r.join();a&&(this.lights=r),s&&id(this.context,s),(g||s)&&this.update(a,this.lcd)}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kc=0,nl=1,Vc=2;var il=1,Hc=2,gn=3,Cn=0,De=1,_n=2,Ln=0,Rn=1,tr=2,sl=3,rl=4,Gc=5,Xn=100,Wc=101,Xc=102,qc=103,Yc=104,Zc=200,Jc=201,$c=202,Kc=203,Br=204,zr=205,Qc=206,jc=207,th=208,eh=209,nh=210,ih=211,sh=212,rh=213,ah=214,ua=0,da=1,fa=2,ui=3,pa=4,ma=5,ga=6,_a=7,al=0,oh=1,lh=2,Un=0,ch=1,hh=2,uh=3,dh=4,fh=5,ph=6,mh=7;var ol=300,gi=301,_i=302,ns=303,xa=304,er=306,Gi=1e3,Wn=1001,kr=1002,Ae=1003,gh=1004;var nr=1005;var en=1006,va=1007;var xn=1008;var rn=1009,ll=1010,cl=1011,is=1012,ya=1013,jn=1014,Je=1015,ss=1016,Ma=1017,Sa=1018,rs=1020,hl=35902,ul=35899,dl=1021,fl=1022,Fe=1023,Wi=1026,as=1027,pl=1028,ba=1029,ml=1030,Ea=1031;var Ta=1033,ir=33776,sr=33777,rr=33778,ar=33779,wa=35840,Aa=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,Da=37496,La=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Va=37816,Ha=37817,Ga=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ja=36495,$a=36283,Ka=36284,Qa=36285,ja=36286;var Es=2300,Vr=2301,Or=2302,Go=2400,Wo=2401,Xo=2402;var _h=3200,xh=3201;var gl=0,vh=1,Nn="",Me="srgb",di="srgb-linear",Ts="linear",jt="srgb";var hi=7680;var qo=519,yh=512,Mh=513,Sh=514,_l=515,bh=516,Eh=517,Th=518,wh=519,Yo=35044;var xl="300 es",tn=2e3,ws=2001;var In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=1234567,ys=Math.PI/180,Xi=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function vl(i,t){return(i%t+t)%t}function sd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function rd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ms(i,t,e){return(1-e)*i+e*t}function ad(i,t,e,n){return Ms(i,t,1-Math.exp(-e*n))}function od(i,t=1){return t-Math.abs(vl(i,t*2)-t)}function ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ud(i,t){return i+Math.random()*(t-i)}function dd(i){return i*(.5-Math.random())}function fd(i){i!==void 0&&(pc=i);let t=pc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pd(i){return i*ys}function md(i){return i*Xi}function gd(i){return(i&i-1)===0&&i!==0}function _d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yl={DEG2RAD:ys,RAD2DEG:Xi,generateUUID:xi,clamp:Wt,euclideanModulo:vl,mapLinear:sd,inverseLerp:rd,lerp:Ms,damp:ad,pingpong:od,smoothstep:ld,smootherstep:cd,randInt:hd,randFloat:ud,randFloatSpread:dd,seededRandom:fd,degToRad:pd,radToDeg:md,isPowerOfTwo:gd,ceilPowerOfTwo:_d,floorPowerOfTwo:xd,setQuaternionFromProperEuler:vd,normalize:Pe,denormalize:Vi},ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*x,T=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let C=Math.sqrt(E),A=Math.atan2(C,p*T);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}let y=o*T;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-o){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xo.copy(this).projectOnVector(t),this.sub(xo)}reflect(t){return this.sub(xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xo=new D,mc=new Pn,kt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],T=s[1],E=s[4],y=s[7],C=s[2],A=s[5],I=s[8];return r[0]=a*x+o*T+c*C,r[3]=a*m+o*E+c*A,r[6]=a*p+o*y+c*I,r[1]=l*x+h*T+u*C,r[4]=l*m+h*E+u*A,r[7]=l*p+h*y+u*I,r[2]=d*x+f*T+g*C,r[5]=d*m+f*E+g*A,r[8]=d*p+f*y+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vo.makeScale(t,e)),this}rotate(t){return this.premultiply(vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vo=new kt;function Ml(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ah(){let i=As("canvas");return i.style.display="block",i}var gc={};function qi(i){i in gc||(gc[i]=!0,console.warn(i))}function Ch(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _c=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let i={enabled:!0,workingColorSpace:di,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[di]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:_c,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),i}var Jt=yd();function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,Hr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=As("canvas")),Ri.width=t.width,Ri.height=t.height;let s=Ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=As("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=An(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(An(e[n]/255)*255):e[n]=An(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Md=0,Yi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yo(s[a].image)):r.push(yo(s[a]))}else r=yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sd=0,Mo=new D,Se=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=en,a=xn,o=Fe,c=rn,l=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=xi(),this.name="",this.source=new Yi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Se.DEFAULT_IMAGE=null;Se.DEFAULT_MAPPING=ol;Se.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,y=(f+1)/2,C=(p+1)/2,A=(h+d)/4,I=(u+x)/4,L=(g+m)/4;return E>y&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=I/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=L/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=I/r,s=L/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gr=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Se(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Gr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cs=class extends Se{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends Se{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ke):Ke.fromBufferAttribute(r,a),Ke.applyMatrix4(t.matrixWorld),this.expandByPoint(Ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ke),Ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),_r.subVectors(this.max,ms),Ii.subVectors(t.a,ms),Pi.subVectors(t.b,ms),Di.subVectors(t.c,ms),On.subVectors(Pi,Ii),Bn.subVectors(Di,Pi),ai.subVectors(Ii,Di);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-ai.z,ai.y,On.z,0,-On.x,Bn.z,0,-Bn.x,ai.z,0,-ai.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-ai.y,ai.x,0];return!So(e,Ii,Pi,Di,_r)||(e=[1,0,0,0,1,0,0,0,1],!So(e,Ii,Pi,Di,_r))?!1:(xr.crossVectors(On,Bn),e=[xr.x,xr.y,xr.z],So(e,Ii,Pi,Di,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new D,new D,new D,new D,new D,new D,new D,new D],Ke=new D,gr=new qn,Ii=new D,Pi=new D,Di=new D,On=new D,Bn=new D,ai=new D,ms=new D,_r=new D,xr=new D,oi=new D;function So(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);let o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),c=t.dot(oi),l=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bd=new qn,gs=new D,bo=new D,Zi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);let e=gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(bo)),this.expandByPoint(gs.copy(t.center).sub(bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bn=new D,Eo=new D,vr=new D,zn=new D,To=new D,yr=new D,wo=new D,Rs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eo.copy(t).add(e).multiplyScalar(.5),vr.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(Eo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vr),o=zn.dot(this.direction),c=-zn.dot(vr),l=zn.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Eo).addScaledVector(vr,d),f}intersectSphere(t,e){bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){To.subVectors(e,t),yr.subVectors(n,t),wo.crossVectors(To,yr);let a=this.direction.dot(wo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,t);let c=o*this.direction.dot(yr.crossVectors(zn,yr));if(c<0)return null;let l=o*this.direction.dot(To.cross(zn));if(l<0||c+l>a)return null;let h=-o*zn.dot(wo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),a=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,Td)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),kn.crossVectors(n,ke),kn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),kn.crossVectors(n,ke)),kn.normalize(),Mr.crossVectors(ke,kn),s[0]=kn.x,s[4]=Mr.x,s[8]=ke.x,s[1]=kn.y,s[5]=Mr.y,s[9]=ke.y,s[2]=kn.z,s[6]=Mr.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],T=n[3],E=n[7],y=n[11],C=n[15],A=s[0],I=s[4],L=s[8],S=s[12],M=s[1],R=s[5],O=s[9],k=s[13],W=s[2],q=s[6],G=s[10],et=s[14],H=s[3],ut=s[7],_t=s[11],yt=s[15];return r[0]=a*A+o*M+c*W+l*H,r[4]=a*I+o*R+c*q+l*ut,r[8]=a*L+o*O+c*G+l*_t,r[12]=a*S+o*k+c*et+l*yt,r[1]=h*A+u*M+d*W+f*H,r[5]=h*I+u*R+d*q+f*ut,r[9]=h*L+u*O+d*G+f*_t,r[13]=h*S+u*k+d*et+f*yt,r[2]=g*A+x*M+m*W+p*H,r[6]=g*I+x*R+m*q+p*ut,r[10]=g*L+x*O+m*G+p*_t,r[14]=g*S+x*k+m*et+p*yt,r[3]=T*A+E*M+y*W+C*H,r[7]=T*I+E*R+y*q+C*ut,r[11]=T*L+E*O+y*G+C*_t,r[15]=T*S+E*k+y*et+C*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+x*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],T=u*m*l-x*d*l+x*c*f-o*m*f-u*c*p+o*d*p,E=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,y=h*x*l-g*u*l+g*o*f-a*x*f-h*o*p+a*u*p,C=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,A=e*T+n*E+s*y+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=T*I,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*I,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*p+n*c*p)*I,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*I,t[4]=E*I,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*I,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*I,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*I,t[8]=y*I,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*I,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*p+e*o*p)*I,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*I,t[12]=C*I,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*I,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,T=c*l,E=c*h,y=c*u,C=n.x,A=n.y,I=n.z;return s[0]=(1-(x+p))*C,s[1]=(f+y)*C,s[2]=(g-E)*C,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(d+p))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+E)*I,s[9]=(m-T)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Li.set(s[0],s[1],s[2]).length(),a=Li.set(s[4],s[5],s[6]).length(),o=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qe.copy(this);let l=1/r,h=1/a,u=1/o;return Qe.elements[0]*=l,Qe.elements[1]*=l,Qe.elements[2]*=l,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=u,Qe.elements[9]*=u,Qe.elements[10]*=u,e.setFromRotationMatrix(Qe),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=tn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===tn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ws)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=tn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===tn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ws)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Li=new D,Qe=new he,Ed=new D(0,0,0),Td=new D(1,1,1),kn=new D,Mr=new D,ke=new D,vc=new he,yc=new Pn,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yc.setFromEuler(this),this.setFromQuaternion(yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Ji=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wd=0,Mc=new D,Ui=new Pn,En=new he,Sr=new D,_s=new D,Ad=new D,Cd=new Pn,Sc=new D(1,0,0),bc=new D(0,1,0),Ec=new D(0,0,1),Tc={type:"added"},Rd={type:"removed"},Ni={type:"childadded",child:null},Ao={type:"childremoved",child:null},Ce=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new nn,n=new Pn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new kt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return Mc.copy(t).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(_s,Sr,this.up):En.lookAt(Sr,_s,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(En),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rd),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new D(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=new D,Tn=new D,Co=new D,wn=new D,Fi=new D,Oi=new D,wc=new D,Ro=new D,Io=new D,Po=new D,Do=new de,Lo=new de,Uo=new de,Gn=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),je.subVectors(t,e),s.cross(je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){je.subVectors(s,e),Tn.subVectors(n,e),Co.subVectors(t,e);let a=je.dot(je),o=je.dot(Tn),c=je.dot(Co),l=Tn.dot(Tn),h=Tn.dot(Co),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wn.x),c.addScaledVector(a,wn.y),c.addScaledVector(o,wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Do.setScalar(0),Lo.setScalar(0),Uo.setScalar(0),Do.fromBufferAttribute(t,e),Lo.fromBufferAttribute(t,n),Uo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Do,r.x),a.addScaledVector(Lo,r.y),a.addScaledVector(Uo,r.z),a}static isFrontFacing(t,e,n,s){return je.subVectors(n,e),Tn.subVectors(t,e),je.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),je.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Fi.subVectors(s,n),Oi.subVectors(r,n),Ro.subVectors(t,n);let c=Fi.dot(Ro),l=Oi.dot(Ro);if(c<=0&&l<=0)return e.copy(n);Io.subVectors(t,s);let h=Fi.dot(Io),u=Oi.dot(Io);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Fi,a);Po.subVectors(t,r);let f=Fi.dot(Po),g=Oi.dot(Po);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Oi,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return wc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(wc,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(Fi,a).addScaledVector(Oi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},br={h:0,s:0,l:0};function No(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=vl(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=No(a,r,t+1/3),this.g=No(a,r,t),this.b=No(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=Rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Jt.workingToColorSpace(Te.copy(this),t),Math.round(Wt(Te.r*255,0,255))*65536+Math.round(Wt(Te.g*255,0,255))*256+Math.round(Wt(Te.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Me){Jt.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(br);let n=Ms(Vn.h,br.h,e),s=Ms(Vn.s,br.s,e),r=Ms(Vn.l,br.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Ht;Ht.NAMES=Rh;var Id=0,Yn=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Rn,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Br,this.blendDst=zr,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rn&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Br&&(n.blendSrc=this.blendSrc),this.blendDst!==zr&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Dn=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ge=new D,Er=new ht,Pd=0,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yo,this.updateRanges=[],this.gpuType=Je,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yo&&(t.usage=this.usage),t}};var Is=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ps=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dd=0,Ze=new he,Fo=new Ce,Bi=new D,Ve=new qn,xs=new qn,ye=new D,Ue=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ml(t)?Ps:Is)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(Ve.min,xs.min),Ve.expandByPoint(ye),ye.addVectors(Ve.max,xs.max),Ve.expandByPoint(ye)):(Ve.expandByPoint(xs.min),Ve.expandByPoint(xs.max))}Ve.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ye.fromBufferAttribute(o,l),c&&(Bi.fromBufferAttribute(t,l),ye.add(Bi)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new D,c[L]=new D;let l=new D,h=new D,u=new D,d=new ht,f=new ht,g=new ht,x=new D,m=new D;function p(L,S,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[L].add(x),o[S].add(x),o[M].add(x),c[L].add(m),c[S].add(m),c[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,S=T.length;L<S;++L){let M=T[L],R=M.start,O=M.count;for(let k=R,W=R+O;k<W;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let E=new D,y=new D,C=new D,A=new D;function I(L){C.fromBufferAttribute(s,L),A.copy(C);let S=o[L];E.copy(S),E.sub(C.multiplyScalar(C.dot(S))).normalize(),y.crossVectors(A,S);let R=y.dot(c[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,R)}for(let L=0,S=T.length;L<S;++L){let M=T[L],R=M.start,O=M.count;for(let k=R,W=R+O;k<W;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ac=new he,li=new Rs,Tr=new Zi,Cc=new D,wr=new D,Ar=new D,Cr=new D,Oo=new D,Rr=new D,Rc=new D,Ir=new D,Ne=class extends Ce{constructor(t=new Ue,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Oo.fromBufferAttribute(u,t),a?Rr.addScaledVector(Oo,h):Rr.addScaledVector(Oo.sub(e),h))}e.add(Rr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(Tr.containsPoint(li.origin)===!1&&(li.intersectSphere(Tr,Cc)===null||li.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Ac.copy(r).invert(),li.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],T=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=T,C=E;y<C;y+=3){let A=o.getX(y),I=o.getX(y+1),L=o.getX(y+2);s=Pr(this,p,t,n,l,h,u,A,I,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);s=Pr(this,a,t,n,l,h,u,T,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],T=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=T,C=E;y<C;y+=3){let A=y,I=y+1,L=y+2;s=Pr(this,p,t,n,l,h,u,A,I,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=m,E=m+1,y=m+2;s=Pr(this,a,t,n,l,h,u,T,E,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ld(i,t,e,n,s,r,a,o){let c;if(t.side===De?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Cn,o),c===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ir);return l<e.near||l>e.far?null:{distance:l,point:Ir.clone(),object:i}}function Pr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,wr),i.getVertexPosition(c,Ar),i.getVertexPosition(l,Cr);let h=Ld(i,t,e,n,wr,Ar,Cr,Rc);if(h){let u=new D;Gn.getBarycoord(Rc,wr,Ar,Cr,u),s&&(h.uv=Gn.getInterpolatedAttribute(s,o,c,l,u,new ht)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,o,c,l,u,new ht)),a&&(h.normal=Gn.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};Gn.getNormal(wr,Ar,Cr,d.normal),h.face=d,h.barycoord=u}return h}var Zn=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(x,m,p,T,E,y,C,A,I,L,S){let M=y/I,R=C/L,O=y/2,k=C/2,W=A/2,q=I+1,G=L+1,et=0,H=0,ut=new D;for(let _t=0;_t<G;_t++){let yt=_t*R-k;for(let zt=0;zt<q;zt++){let Yt=zt*M-O;ut[x]=Yt*T,ut[m]=yt*E,ut[p]=W,l.push(ut.x,ut.y,ut.z),ut[x]=0,ut[m]=0,ut[p]=A>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(zt/I),u.push(1-_t/L),et+=1}}for(let _t=0;_t<L;_t++)for(let yt=0;yt<I;yt++){let zt=d+yt+q*_t,Yt=d+yt+q*(_t+1),Qt=d+(yt+1)+q*(_t+1),Zt=d+(yt+1)+q*_t;c.push(zt,Yt,Zt),c.push(Yt,Qt,Zt),H+=6}o.addGroup(f,H,S),f+=H,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Re(i){let t={};for(let e=0;e<i.length;e++){let n=vi(i[e]);for(let s in n)t[s]=n[s]}return t}function Ud(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Ih={clone:vi,merge:Re},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vi(t.uniforms),this.uniformsGroups=Ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ds=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hn=new D,Ic=new ht,Pc=new ht,we=class extends Ds{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xi*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,Ic,Pc),e.subVectors(Pc,Ic)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ys*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zi=-90,ki=1,Xr=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new we(zi,ki,t,e);s.layers=this.layers,this.add(s);let r=new we(zi,ki,t,e);r.layers=this.layers,this.add(r);let a=new we(zi,ki,t,e);a.layers=this.layers,this.add(a);let o=new we(zi,ki,t,e);o.layers=this.layers,this.add(o);let c=new we(zi,ki,t,e);c.layers=this.layers,this.add(c);let l=new we(zi,ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ls=class extends Se{constructor(t=[],e=gi,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qr=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ls(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Ln});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===xn&&(e.minFilter=en),new Xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},dn=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Od={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Us=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ns=class extends Se{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ae,h=Ae,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bo=new D,Bd=new D,zd=new kt,un=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bo.subVectors(n,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zd.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new Zi,kd=new ht(.5,.5),Dr=new D,Ki=class{constructor(t=new un,e=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],T=r[12],E=r[13],y=r[14],C=r[15];if(s[0].setComponents(l-a,f-h,p-g,C-T).normalize(),s[1].setComponents(l+a,f+h,p+g,C+T).normalize(),s[2].setComponents(l+o,f+u,p+x,C+E).normalize(),s[3].setComponents(l-o,f-u,p-x,C-E).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,C-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,C-y).normalize(),e===tn)s[5].setComponents(l+c,f+d,p+m,C+y).normalize();else if(e===ws)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);let e=kd.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jn=class extends Se{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fs=class extends Se{constructor(t,e,n=jn,s,r,a,o=Ae,c=Ae,l,h=Wi,u=1){if(h!==Wi&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Os=class extends Se{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Bs=class i extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new D,h=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qi=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;T(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function T(){let y=new D,C=new D,A=0,I=(e-t)/n;for(let L=0;L<=r;L++){let S=[],M=L/r,R=M*(e-t)+t;for(let O=0;O<=s;O++){let k=O/s,W=k*c+o,q=Math.sin(W),G=Math.cos(W);C.x=R*q,C.y=-M*n+m,C.z=R*G,u.push(C.x,C.y,C.z),y.set(q,I,G).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-M),S.push(g++)}x.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let M=x[S][L],R=x[S+1][L],O=x[S+1][L+1],k=x[S][L+1];(t>0||S!==0)&&(h.push(M,R,k),A+=3),(e>0||S!==r-1)&&(h.push(R,O,k),A+=3)}l.addGroup(p,A,0),p+=A}function E(y){let C=g,A=new ht,I=new D,L=0,S=y===!0?t:e,M=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let R=g;for(let O=0;O<=s;O++){let W=O/s*c+o,q=Math.cos(W),G=Math.sin(W);I.x=S*G,I.y=m*M,I.z=S*q,u.push(I.x,I.y,I.z),d.push(0,M,0),A.x=q*.5+.5,A.y=G*.5*M+.5,f.push(A.x,A.y),g++}for(let O=0;O<s;O++){let k=C+O,W=R+O;y===!0?h.push(W,W+1,k):h.push(W+1,W,k),L+=3}l.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ge=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,c=new he;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Wt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ji=class extends Ge{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yr=class extends ji{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Lr=new D,zo=new bl,ko=new bl,Vo=new bl,Zr=class extends Ge{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Lr.subVectors(s[0],s[1]).add(s[0]),l=Lr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),ko.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Vo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ko.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Vo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(zo.calc(c),ko.calc(c),Vo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Vd(i,t){let e=1-i;return e*e*t}function Hd(i,t){return 2*(1-i)*i*t}function Gd(i,t){return i*i*t}function Ss(i,t,e,n){return Vd(i,t)+Hd(i,e)+Gd(i,n)}function Wd(i,t){let e=1-i;return e*e*e*t}function Xd(i,t){let e=1-i;return 3*e*e*i*t}function qd(i,t){return 3*(1-i)*i*i*t}function Yd(i,t){return i*i*i*t}function bs(i,t,e,n,s){return Wd(i,t)+Xd(i,e)+qd(i,n)+Yd(i,s)}var zs=class extends Ge{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,s.x,r.x,a.x,o.x),bs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jr=class extends Ge{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,s.x,r.x,a.x,o.x),bs(t,s.y,r.y,a.y,o.y),bs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ks=class extends Ge{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Ge{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vs=class extends Ge{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ss(t,s.x,r.x,a.x),Ss(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Ge{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ss(t,s.x,r.x,a.x),Ss(t,s.y,r.y,a.y),Ss(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hs=class extends Ge{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Dc(o,c.x,l.x,h.x,u.x),Dc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Yr,CatmullRomCurve3:Zr,CubicBezierCurve:zs,CubicBezierCurve3:Jr,EllipseCurve:ji,LineCurve:ks,LineCurve3:$r,QuadraticBezierCurve:Vs,QuadraticBezierCurve3:Kr,SplineCurve:Hs}),Qr=class extends Ge{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zo[s.type]().fromJSON(s))}return this}},$n=class extends Qr{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ks(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vs(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new zs(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Hs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new ji(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mn=class extends $n{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new $n().fromJSON(s))}return this}};function Zd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ph(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=jd(i,t,r,e)),i.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Gs(r,a,e,o,c,l,0),a}function Ph(i,t,e,n,s){let r;if(s===uf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Lc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Lc(a/n|0,i[a],i[a+1],r);return r&&ts(r,r.next)&&(Xs(r),r=r.next),r}function fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ts(e,e.next)||ce(e.prev,e,e.next)===0)){if(Xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&rf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?$d(i,n,s,r):Jd(i)){t.push(c.i,i.i,l.i),Xs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Kd(fi(i),t),Gs(i,t,e,n,s,r,2)):a===2&&Qd(i,t,e,n,s,r):Gs(fi(i),t,e,n,s,r,1);break}}}function Jd(i){let t=i.prev,e=i,n=i.next;if(ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&vs(s,o,r,c,a,l,g.x,g.y)&&ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $d(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ce(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),x=Math.max(o,c,l),m=Math.max(h,u,d),p=Jo(f,g,t,e,n),T=Jo(x,m,t,e,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=p&&y&&y.z<=T;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&vs(o,h,c,u,l,d,E.x,E.y)&&ce(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&vs(o,h,c,u,l,d,y.x,y.y)&&ce(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&vs(o,h,c,u,l,d,E.x,E.y)&&ce(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=T;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&vs(o,h,c,u,l,d,y.x,y.y)&&ce(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Kd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ts(n,s)&&Lh(n,e,e.next,s)&&Ws(n,s)&&Ws(s,n)&&(t.push(n.i,e.i,s.i),Xs(e),Xs(e.next),e=i=s),e=e.next}while(e!==i);return fi(e)}function Qd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lf(a,o)){let c=Uh(a,o);a=fi(a,a.next),c=fi(c,c.next),Gs(a,t,e,n,s,r,0),Gs(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Ph(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(of(l))}s.sort(tf);for(let r=0;r<s.length;r++)e=ef(s[r],e);return e}function tf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ef(i,t){let e=nf(i,t);if(!e)return t;let n=Uh(e,i);return fi(n,n.next),fi(e,e.next)}function nf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ts(i,e))return e;do{if(ts(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Dh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ws(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&sf(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function sf(i,t){return ce(i.prev,i,t.prev)<0&&ce(t.next,i,i.next)<0}function rf(i,t,e,n){let s=i;do s.z===0&&(s.z=Jo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,af(s)}function af(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Jo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function of(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function vs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Dh(i,t,e,n,s,r,a,o)}function lf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cf(i,t)&&(Ws(i,t)&&Ws(t,i)&&hf(i,t)&&(ce(i.prev,i,t.prev)||ce(i,t.prev,t))||ts(i,t)&&ce(i.prev,i,i.next)>0&&ce(t.prev,t,t.next)>0)}function ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ts(i,t){return i.x===t.x&&i.y===t.y}function Lh(i,t,e,n){let s=Nr(ce(i,t,e)),r=Nr(ce(i,t,n)),a=Nr(ce(e,n,i)),o=Nr(ce(e,n,t));return!!(s!==r&&a!==o||s===0&&Ur(i,e,t)||r===0&&Ur(i,n,t)||a===0&&Ur(e,i,n)||o===0&&Ur(e,t,n))}function Ur(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Nr(i){return i>0?1:i<0?-1:0}function cf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ws(i,t){return ce(i.prev,i,i.next)<0?ce(i,t,i.next)>=0&&ce(i,i.prev,t)>=0:ce(i,t,i.prev)<0||ce(i,i.next,t)<0}function hf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uh(i,t){let e=$o(i.i,i.x,i.y),n=$o(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lc(i,t,e,n){let s=$o(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $o(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ko=class{static triangulate(t,e,n=2){return Zd(t,e,n)}},fn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uc(t),Nc(n,t);let a=t.length;e.forEach(Uc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Nc(n,e[c]);let o=Ko.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Uc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qs=class i extends Ue{constructor(t=new mn([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:df,E,y=!1,C,A,I,L;p&&(E=p.getSpacedPoints(h),y=!0,d=!1,C=p.computeFrenetFrames(h,!1),A=new D,I=new D,L=new D),d||(m=0,f=0,g=0,x=0);let S=o.extractPoints(l),M=S.shape,R=S.holes;if(!fn.isClockWise(M)){M=M.reverse();for(let j=0,$=R.length;j<$;j++){let J=R[j];fn.isClockWise(J)&&(R[j]=J.reverse())}}function k(j){let J=10000000000000001e-36,Z=j[0];for(let lt=1;lt<=j.length;lt++){let nt=lt%j.length,ct=j[nt],Ot=ct.x-Z.x,Ft=ct.y-Z.y,b=Ot*Ot+Ft*Ft,_=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(Z.x),Math.abs(Z.y)),F=J*_*_;if(b<=F){j.splice(nt,1),lt--;continue}Z=ct}}k(M),R.forEach(k);let W=R.length,q=M;for(let j=0;j<W;j++){let $=R[j];M=M.concat($)}function G(j,$,J){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector($,J)}let et=M.length;function H(j,$,J){let Z,lt,nt,ct=j.x-$.x,Ot=j.y-$.y,Ft=J.x-j.x,b=J.y-j.y,_=ct*ct+Ot*Ot,F=ct*b-Ot*Ft;if(Math.abs(F)>Number.EPSILON){let V=Math.sqrt(_),Q=Math.sqrt(Ft*Ft+b*b),X=$.x-Ot/V,At=$.y+ct/V,ot=J.x-b/Q,Et=J.y+Ft/Q,Tt=((ot-X)*b-(Et-At)*Ft)/(ct*b-Ot*Ft);Z=X+ct*Tt-j.x,lt=At+Ot*Tt-j.y;let it=Z*Z+lt*lt;if(it<=2)return new ht(Z,lt);nt=Math.sqrt(it/2)}else{let V=!1;ct>Number.EPSILON?Ft>Number.EPSILON&&(V=!0):ct<-Number.EPSILON?Ft<-Number.EPSILON&&(V=!0):Math.sign(Ot)===Math.sign(b)&&(V=!0),V?(Z=-Ot,lt=ct,nt=Math.sqrt(_)):(Z=ct,lt=Ot,nt=Math.sqrt(_/2))}return new ht(Z/nt,lt/nt)}let ut=[];for(let j=0,$=q.length,J=$-1,Z=j+1;j<$;j++,J++,Z++)J===$&&(J=0),Z===$&&(Z=0),ut[j]=H(q[j],q[J],q[Z]);let _t=[],yt,zt=ut.concat();for(let j=0,$=W;j<$;j++){let J=R[j];yt=[];for(let Z=0,lt=J.length,nt=lt-1,ct=Z+1;Z<lt;Z++,nt++,ct++)nt===lt&&(nt=0),ct===lt&&(ct=0),yt[Z]=H(J[Z],J[nt],J[ct]);_t.push(yt),zt=zt.concat(yt)}let Yt;if(m===0)Yt=fn.triangulateShape(q,R);else{let j=[],$=[];for(let J=0;J<m;J++){let Z=J/m,lt=f*Math.cos(Z*Math.PI/2),nt=g*Math.sin(Z*Math.PI/2)+x;for(let ct=0,Ot=q.length;ct<Ot;ct++){let Ft=G(q[ct],ut[ct],nt);Rt(Ft.x,Ft.y,-lt),Z===0&&j.push(Ft)}for(let ct=0,Ot=W;ct<Ot;ct++){let Ft=R[ct];yt=_t[ct];let b=[];for(let _=0,F=Ft.length;_<F;_++){let V=G(Ft[_],yt[_],nt);Rt(V.x,V.y,-lt),Z===0&&b.push(V)}Z===0&&$.push(b)}}Yt=fn.triangulateShape(j,$)}let Qt=Yt.length,Zt=g+x;for(let j=0;j<et;j++){let $=d?G(M[j],zt[j],Zt):M[j];y?(I.copy(C.normals[0]).multiplyScalar($.x),A.copy(C.binormals[0]).multiplyScalar($.y),L.copy(E[0]).add(I).add(A),Rt(L.x,L.y,L.z)):Rt($.x,$.y,0)}for(let j=1;j<=h;j++)for(let $=0;$<et;$++){let J=d?G(M[$],zt[$],Zt):M[$];y?(I.copy(C.normals[j]).multiplyScalar(J.x),A.copy(C.binormals[j]).multiplyScalar(J.y),L.copy(E[j]).add(I).add(A),Rt(L.x,L.y,L.z)):Rt(J.x,J.y,u/h*j)}for(let j=m-1;j>=0;j--){let $=j/m,J=f*Math.cos($*Math.PI/2),Z=g*Math.sin($*Math.PI/2)+x;for(let lt=0,nt=q.length;lt<nt;lt++){let ct=G(q[lt],ut[lt],Z);Rt(ct.x,ct.y,u+J)}for(let lt=0,nt=R.length;lt<nt;lt++){let ct=R[lt];yt=_t[lt];for(let Ot=0,Ft=ct.length;Ot<Ft;Ot++){let b=G(ct[Ot],yt[Ot],Z);y?Rt(b.x,b.y+E[h-1].y,E[h-1].x+J):Rt(b.x,b.y,u+J)}}}Y(),tt();function Y(){let j=s.length/3;if(d){let $=0,J=et*$;for(let Z=0;Z<Qt;Z++){let lt=Yt[Z];bt(lt[2]+J,lt[1]+J,lt[0]+J)}$=h+m*2,J=et*$;for(let Z=0;Z<Qt;Z++){let lt=Yt[Z];bt(lt[0]+J,lt[1]+J,lt[2]+J)}}else{for(let $=0;$<Qt;$++){let J=Yt[$];bt(J[2],J[1],J[0])}for(let $=0;$<Qt;$++){let J=Yt[$];bt(J[0]+et*h,J[1]+et*h,J[2]+et*h)}}n.addGroup(j,s.length/3-j,0)}function tt(){let j=s.length/3,$=0;vt(q,$),$+=q.length;for(let J=0,Z=R.length;J<Z;J++){let lt=R[J];vt(lt,$),$+=lt.length}n.addGroup(j,s.length/3-j,1)}function vt(j,$){let J=j.length;for(;--J>=0;){let Z=J,lt=J-1;lt<0&&(lt=j.length-1);for(let nt=0,ct=h+m*2;nt<ct;nt++){let Ot=et*nt,Ft=et*(nt+1),b=$+Z+Ot,_=$+lt+Ot,F=$+lt+Ft,V=$+Z+Ft;Xt(b,_,F,V)}}}function Rt(j,$,J){c.push(j),c.push($),c.push(J)}function bt(j,$,J){ie(j),ie($),ie(J);let Z=s.length/3,lt=T.generateTopUV(n,s,Z-3,Z-2,Z-1);w(lt[0]),w(lt[1]),w(lt[2])}function Xt(j,$,J,Z){ie(j),ie($),ie(Z),ie($),ie(J),ie(Z);let lt=s.length/3,nt=T.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);w(nt[0]),w(nt[1]),w(nt[3]),w(nt[1]),w(nt[2]),w(nt[3])}function ie(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function w(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ff(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zo[s.type]().fromJSON(s)),new i(n,t.options)}},df={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,c),new ht(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ht(a,1-c),new ht(l,1-u),new ht(d,1-g),new ht(x,1-p)]:[new ht(o,1-c),new ht(h,1-u),new ht(f,1-g),new ht(m,1-p)]}};function ff(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pi=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let T=p*d-a;for(let E=0;E<l;E++){let y=E*u-r;g.push(y,-T,0),x.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<o;T++){let E=T+l*p,y=T+l*(p+1),C=T+1+l*(p+1),A=T+1+l*p;f.push(E,y,A),f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ys=class i extends Ue{constructor(t=new mn([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(a,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;fn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let T=g[m];fn.isClockWise(T)===!0&&(g[m]=T.reverse())}let x=fn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let T=g[m];f=f.concat(T)}for(let m=0,p=f.length;m<p;m++){let T=f[m];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let m=0,p=x.length;m<p;m++){let T=x[m],E=T[0]+u,y=T[1]+u,C=T[2]+u;n.push(E,y,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function pf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Zs=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jr=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ta=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ea=class extends mi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Go,endingEnd:Go}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wo:r=t,o=2*e-n;break;case Xo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wo:a=t,c=2*n-e;break;case Xo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,T=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+T*a[l+C]+E*a[c+C]+y*a[u+C];return r}},na=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ia=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},We=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ea(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Es:e=this.InterpolantFactoryMethodDiscrete;break;case Vr:e=this.InterpolantFactoryMethodLinear;break;case Or:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return Or}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&mf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Or,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};We.prototype.ValueTypeName="";We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=Vr;var Kn=class extends We{constructor(t,e,n){super(t,e,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=Es;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="number";var aa=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Js=class extends We{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new aa(this.times,this.values,this.getValueSize(),t)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends We{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Es;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends We{constructor(t,e,n,s){super(t,e,n,s)}};oa.prototype.ValueTypeName="vector";var la=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nh=new la,ca=class{constructor(t){this.manager=t!==void 0?t:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ks=class extends $s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ho=new he,Fc=new D,Oc=new D,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oc),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qs=class extends Ds{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jo=class extends Qo{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends $s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new jo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ha=class extends we{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var El="\\[\\]\\.:\\/",gf=new RegExp("["+El+"]","g"),Tl="[^"+El+"]",_f="[^"+El.replace("\\.","")+"]",xf=/((?:WC+[\/:])*)/.source.replace("WC",Tl),vf=/(WCOD+)?/.source.replace("WCOD",_f),yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Sf=new RegExp("^"+xf+vf+yf+Mf+"$"),bf=["material","materials","bones","map"],tl=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gf,"")}static parseTrackName(t){let e=Sf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=tl;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);var Bc=new he,js=class{constructor(t,e,n=0,s=1/0){this.ray=new Rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ji,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bc),this}intersectObject(t,e=!0,n=[]){return el(t,this,n,e),n.sort(zc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)el(t[s],this,n,e);return n.sort(zc),n}};function zc(i,t){return i.distance-t.distance}function el(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)el(r[a],t,e,!0)}}function wl(i,t,e,n){let s=Ef(n);switch(e){case dl:return i*t;case pl:return i*t/s.components*s.byteLength;case ba:return i*t/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case Ea:return i*t*2/s.components*s.byteLength;case fl:return i*t*3/s.components*s.byteLength;case Fe:return i*t*4/s.components*s.byteLength;case Ta:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(i,16)*Math.max(t,8)/4;case wa:case Ca:return Math.max(i,8)*Math.max(t,8)/2;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case Za:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $a:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qa:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ef(i){switch(i){case rn:case ll:return{byteLength:1,components:1};case is:case cl:case ss:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case jn:case ya:case Je:return{byteLength:4,components:1};case hl:case ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ru(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wf(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$f=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,op=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,vp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ym=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Um=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Nm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,km=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ym=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Km=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ng=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:Af,alphahash_pars_fragment:Cf,alphamap_fragment:Rf,alphamap_pars_fragment:If,alphatest_fragment:Pf,alphatest_pars_fragment:Df,aomap_fragment:Lf,aomap_pars_fragment:Uf,batching_pars_vertex:Nf,batching_vertex:Ff,begin_vertex:Of,beginnormal_vertex:Bf,bsdfs:zf,iridescence_fragment:kf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Hf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Xf,color_fragment:qf,color_pars_fragment:Yf,color_pars_vertex:Zf,color_vertex:Jf,common:$f,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:Qf,displacementmap_pars_vertex:jf,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:ap,envmap_pars_fragment:op,envmap_pars_vertex:lp,envmap_physical_pars_fragment:vp,envmap_vertex:cp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:dp,fog_pars_fragment:fp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:_p,lights_pars_begin:xp,lights_toon_fragment:yp,lights_toon_pars_fragment:Mp,lights_phong_fragment:Sp,lights_phong_pars_fragment:bp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Tp,lights_fragment_begin:wp,lights_fragment_maps:Ap,lights_fragment_end:Cp,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Dp,map_fragment:Lp,map_pars_fragment:Up,map_particle_fragment:Np,map_particle_pars_fragment:Fp,metalnessmap_fragment:Op,metalnessmap_pars_fragment:Bp,morphinstance_vertex:zp,morphcolor_vertex:kp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Gp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:Yp,normal_vertex:Zp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:jp,opaque_fragment:tm,packing:em,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:rm,roughnessmap_fragment:am,roughnessmap_pars_fragment:om,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:cm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:dm,skinning_pars_vertex:fm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:gm,specularmap_pars_fragment:_m,tonemapping_fragment:xm,tonemapping_pars_fragment:vm,transmission_fragment:ym,transmission_pars_fragment:Mm,uv_pars_fragment:Sm,uv_pars_vertex:bm,uv_vertex:Em,worldpos_vertex:Tm,background_vert:wm,background_frag:Am,backgroundCube_vert:Cm,backgroundCube_frag:Rm,cube_vert:Im,cube_frag:Pm,depth_vert:Dm,depth_frag:Lm,distanceRGBA_vert:Um,distanceRGBA_frag:Nm,equirect_vert:Fm,equirect_frag:Om,linedashed_vert:Bm,linedashed_frag:zm,meshbasic_vert:km,meshbasic_frag:Vm,meshlambert_vert:Hm,meshlambert_frag:Gm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:Zm,meshphong_frag:Jm,meshphysical_vert:$m,meshphysical_frag:Km,meshtoon_vert:Qm,meshtoon_frag:jm,points_vert:tg,points_frag:eg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},ft={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},vn={basic:{uniforms:Re([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Re([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Re([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Re([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Re([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Re([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Re([ft.points,ft.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Re([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Re([ft.common,ft.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Re([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Re([ft.sprite,ft.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Re([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Re([ft.lights,ft.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};vn.physical={uniforms:Re([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var to={r:0,b:0,g:0},yi=new nn,ag=new he;function og(i,t,e,n,s,r,a){let o=new Ht(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function x(E){let y=!1,C=g(E);C===null?p(o,c):C&&C.isColor&&(p(C,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,y){let C=g(y);C&&(C.isCubeTexture||C.mapping===er)?(h===void 0&&(h=new Ne(new Zn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:vi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(y.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(yi)),h.material.toneMapped=Jt.getTransfer(C.colorSpace)!==jt,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Ne(new pi(2,2),new sn({name:"BackgroundMaterial",uniforms:vi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(C.colorSpace)!==jt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,y){E.getRGB(to,Sl(i)),n.buffers.color.setClear(to.r,to.g,to.b,y,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(o,c)},render:x,addToRenderList:m,dispose:T}}function lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,R,O,k,W){let q=!1,G=u(k,O,R);r!==G&&(r=G,l(r.object)),q=f(M,k,O,W),q&&g(M,k,O,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(M,R,O,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,O){let k=O.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let q=W[R.id];q===void 0&&(q={},W[R.id]=q);let G=q[k];return G===void 0&&(G=d(c()),q[k]=G),G}function d(M){let R=[],O=[],k=[];for(let W=0;W<e;W++)R[W]=0,O[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,R,O,k){let W=r.attributes,q=R.attributes,G=0,et=O.getAttributes();for(let H in et)if(et[H].location>=0){let _t=W[H],yt=q[H];if(yt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),_t===void 0||_t.attribute!==yt||yt&&_t.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function g(M,R,O,k){let W={},q=R.attributes,G=0,et=O.getAttributes();for(let H in et)if(et[H].location>=0){let _t=q[H];_t===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));let yt={};yt.attribute=_t,_t&&_t.data&&(yt.data=_t.data),W[H]=yt,G++}r.attributes=W,r.attributesNum=G,r.index=k}function x(){let M=r.newAttributes;for(let R=0,O=M.length;R<O;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let O=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;O[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),W[M]!==R&&(i.vertexAttribDivisor(M,R),W[M]=R)}function T(){let M=r.newAttributes,R=r.enabledAttributes;for(let O=0,k=R.length;O<k;O++)R[O]!==M[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function E(M,R,O,k,W,q,G){G===!0?i.vertexAttribIPointer(M,R,O,W,q):i.vertexAttribPointer(M,R,O,k,W,q)}function y(M,R,O,k){x();let W=k.attributes,q=O.getAttributes(),G=R.defaultAttributeValues;for(let et in q){let H=q[et];if(H.location>=0){let ut=W[et];if(ut===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ut!==void 0){let _t=ut.normalized,yt=ut.itemSize,zt=t.get(ut);if(zt===void 0)continue;let Yt=zt.buffer,Qt=zt.type,Zt=zt.bytesPerElement,Y=Qt===i.INT||Qt===i.UNSIGNED_INT||ut.gpuType===ya;if(ut.isInterleavedBufferAttribute){let tt=ut.data,vt=tt.stride,Rt=ut.offset;if(tt.isInstancedInterleavedBuffer){for(let bt=0;bt<H.locationSize;bt++)p(H.location+bt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let bt=0;bt<H.locationSize;bt++)m(H.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let bt=0;bt<H.locationSize;bt++)E(H.location+bt,yt/H.locationSize,Qt,_t,vt*Zt,(Rt+yt/H.locationSize*bt)*Zt,Y)}else{if(ut.isInstancedBufferAttribute){for(let tt=0;tt<H.locationSize;tt++)p(H.location+tt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let tt=0;tt<H.locationSize;tt++)m(H.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let tt=0;tt<H.locationSize;tt++)E(H.location+tt,yt/H.locationSize,Qt,_t,yt*Zt,yt/H.locationSize*tt*Zt,Y)}}else if(G!==void 0){let _t=G[et];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(H.location,_t);break;case 3:i.vertexAttrib3fv(H.location,_t);break;case 4:i.vertexAttrib4fv(H.location,_t);break;default:i.vertexAttrib1fv(H.location,_t)}}}}T()}function C(){L();for(let M in n){let R=n[M];for(let O in R){let k=R[O];for(let W in k)h(k[W].object),delete k[W];delete R[O]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let O in R){let k=R[O];for(let W in k)h(k[W].object),delete k[W];delete R[O]}delete n[M.id]}function I(M){for(let R in n){let O=n[R];if(O[M.id]===void 0)continue;let k=O[M.id];for(let W in k)h(k[W].object),delete k[W];delete O[M.id]}}function L(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function cg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function hg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Fe&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let L=I===ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==rn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Je&&!L)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function ug(i){let t=this,e=null,n=0,s=!1,r=!1,a=new un,o=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let T=r?0:n,E=T*4,y=p.clippingState||null;c.value=y,y=h(g,d,E,f);for(let C=0;C!==E;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=f;E!==x;++E,y+=4)a.copy(u[E]).applyMatrix4(T,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function dg(i){let t=new WeakMap;function e(a,o){return o===ns?a.mapping=gi:o===xa&&(a.mapping=_i),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ns||o===xa)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new qr(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ls=4,Fh=[.125,.215,.35,.446,.526,.582],bi=20,Al=new Qs,Oh=new Ht,Cl=null,Rl=0,Il=0,Pl=!1,Si=(1+Math.sqrt(5))/2,os=1/Si,Bh=[new D(-Si,os,0),new D(Si,os,0),new D(-os,0,Si),new D(os,0,Si),new D(0,Si,-os),new D(0,Si,os),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],fg=new D,io=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=fg}=r;Cl=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cl,Rl,Il),this._renderer.xr.enabled=Pl,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gi||t.mapping===_i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cl=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:ss,format:Fe,colorSpace:di,depthBuffer:!1},s=zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pg(r)),this._blurMaterial=mg(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Al)}_sceneToCubeUV(t,e,n,s,r){let c=new we(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Oh),u.toneMapping=Un,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Dn({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),m=new Ne(new Zn,x),p=!1,T=t.background;T?T.isColor&&(x.color.copy(T),t.background=null,p=!0):(x.color.copy(Oh),p=!0);for(let E=0;E<6;E++){let y=E%3;y===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):y===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let C=this._cubeSize;eo(s,y*C,E>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gi||t.mapping===_i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;eo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Al)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bh[(s-r-1)%Bh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ne(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);let p=[],T=0;for(let I=0;I<bi;++I){let L=I/x,S=Math.exp(-L*L/2);p.push(S),I===0?T+=S:I<m&&(T+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;let y=this._sizeLods[s],C=3*y*(s>E-ls?s-E+ls:0),A=4*(this._cubeSize-y);eo(e,C,A,3*y,2*y),c.setRenderTarget(e),c.render(u,Al)}};function pg(i){let t=[],e=[],n=[],s=i,r=i-ls+1+Fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ls?c=Fh[a-i+ls-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*f),E=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let A=0;A<f;A++){let I=A%3*2/3-1,L=A>2?0:-1,S=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];T.set(S,x*g*A),E.set(d,m*g*A);let M=[A,A,A,A,A,A];y.set(M,p*g*A)}let C=new Ue;C.setAttribute("position",new He(T,x)),C.setAttribute("uv",new He(E,m)),C.setAttribute("faceIndex",new He(y,p)),t.push(C),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zh(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function mg(i,t,e){let n=new Float32Array(bi),s=new D(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function kh(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Vh(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Vl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ns||c===xa,h=c===gi||c===_i;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new io(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new io(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function _g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xg(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let T=f.array;x=f.version;for(let E=0,y=T.length;E<y;E+=3){let C=T[E+0],A=T[E+1],I=T[E+2];d.push(C,A,A,I,I,C)}}else if(g!==void 0){let T=g.array;x=g.version;for(let E=0,y=T.length/3-1;E<y;E+=3){let C=E+0,A=E+1,I=E+2;d.push(C,A,A,I,I,C)}}else return;let m=new(Ml(d)?Ps:Is)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function vg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*x[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mg(i,t,e){let n=new WeakMap,s=new de;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let y=o.attributes.position.count*E,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*C*4*u),I=new Cs(A,y,C,u);I.type=Je,I.needsUpdate=!0;let L=E*4;for(let M=0;M<u;M++){let R=m[M],O=p[M],k=T[M],W=y*C*4*M;for(let q=0;q<R.count;q++){let G=q*L;f===!0&&(s.fromBufferAttribute(R,q),A[W+G+0]=s.x,A[W+G+1]=s.y,A[W+G+2]=s.z,A[W+G+3]=0),g===!0&&(s.fromBufferAttribute(O,q),A[W+G+4]=s.x,A[W+G+5]=s.y,A[W+G+6]=s.z,A[W+G+7]=0),x===!0&&(s.fromBufferAttribute(k,q),A[W+G+8]=s.x,A[W+G+9]=s.y,A[W+G+10]=s.z,A[W+G+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ht(y,C)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Sg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var au=new Se,Hh=new Fs(1,1),ou=new Cs,lu=new Wr,cu=new Ls,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ro(i,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),ve(e,n)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),ve(e,n)}}function Rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),ve(e,n)}}function Ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=_l,r=Hh):r=au,e.setTexture2D(t||r,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lu,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cu,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ou,s)}function Hg(i){switch(i){case 5126:return bg;case 35664:return Eg;case 35665:return Tg;case 35666:return wg;case 35674:return Ag;case 35675:return Cg;case 35676:return Rg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return Dg;case 35669:case 35673:return Lg;case 5125:return Ug;case 36294:return Ng;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Gg(i,t){i.uniform1fv(this.addr,t)}function Wg(i,t){let e=hs(t,this.size,2);i.uniform2fv(this.addr,e)}function Xg(i,t){let e=hs(t,this.size,3);i.uniform3fv(this.addr,e)}function qg(i,t){let e=hs(t,this.size,4);i.uniform4fv(this.addr,e)}function Yg(i,t){let e=hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zg(i,t){let e=hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jg(i,t){let e=hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $g(i,t){i.uniform1iv(this.addr,t)}function Kg(i,t){i.uniform2iv(this.addr,t)}function Qg(i,t){i.uniform3iv(this.addr,t)}function jg(i,t){i.uniform4iv(this.addr,t)}function t0(i,t){i.uniform1uiv(this.addr,t)}function e0(i,t){i.uniform2uiv(this.addr,t)}function n0(i,t){i.uniform3uiv(this.addr,t)}function i0(i,t){i.uniform4uiv(this.addr,t)}function s0(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||au,r[a])}function r0(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lu,r[a])}function a0(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||cu,r[a])}function o0(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ou,r[a])}function l0(i){switch(i){case 5126:return Gg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return $g;case 35667:case 35671:return Kg;case 35668:case 35672:return Qg;case 35669:case 35673:return jg;case 5125:return t0;case 36294:return e0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return o0}}var Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hg(e.type)}},Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l0(e.type)}},Nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function Zh(i,t){i.seq.push(t),i.map[t.id]=t}function c0(i,t,e){let n=i.name,s=n.length;for(Dl.lastIndex=0;;){let r=Dl.exec(n),a=Dl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zh(e,l===void 0?new Ll(o,i,t):new Ul(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Nl(o),Zh(e,u)),e=u}}}var cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);c0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Jh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var h0=37297,u0=0;function d0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $h=new kt;function f0(i){Jt._getMatrix($h,Jt.workingColorSpace,i);let t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Ts:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+d0(i.getShaderSource(t),o)}else return r}function p0(i,t){let e=f0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function m0(i,t){let e;switch(t){case ch:e="Linear";break;case hh:e="Reinhard";break;case uh:e="Cineon";break;case dh:e="ACESFilmic";break;case ph:e="AgX";break;case mh:e="Neutral";break;case fh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var no=new D;function g0(){Jt.getLuminanceCoefficients(no);let i=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function x0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function or(i){return i!==""}function Qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace(y0,S0)}var M0=new Map;function S0(i,t){let e=Gt[t];if(e===void 0){let n=M0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fl(e)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(b0,E0)}function E0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function T0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===il?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function w0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gi:case _i:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function A0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_i&&(t="ENVMAP_MODE_REFRACTION"),t}function C0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case al:t="ENVMAP_BLENDING_MULTIPLY";break;case oh:t="ENVMAP_BLENDING_MIX";break;case lh:t="ENVMAP_BLENDING_ADD";break}return t}function R0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function I0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=T0(e),l=w0(e),h=A0(e),u=C0(e),d=R0(e),f=_0(e),g=x0(r),x=s.createProgram(),m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(or).join(`
`),p.length>0&&(p+=`
`)):(m=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Un?m0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,p0("linearToOutputTexel",e.outputColorSpace),g0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),a=Fl(a),a=Qh(a,e),a=jh(a,e),o=Fl(o),o=Qh(o,e),o=jh(o,e),a=tu(a),o=tu(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=T+m+a,y=T+p+o,C=Jh(s,s.VERTEX_SHADER,E),A=Jh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(C)||"",W=s.getShaderInfoLog(A)||"",q=O.trim(),G=k.trim(),et=W.trim(),H=!0,ut=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,A);else{let _t=Kh(s,C,"vertex"),yt=Kh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+_t+`
`+yt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||et==="")&&(ut=!1);ut&&(R.diagnostics={runnable:H,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:et,prefix:p}})}s.deleteShader(C),s.deleteShader(A),L=new cs(s,x),S=v0(s,x)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,h0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}var P0=0,Ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bl(t),e.set(t,n)),n}},Bl=class{constructor(t){this.id=P0++,this.code=t,this.usedTimes=0}};function D0(i,t,e,n,s,r,a){let o=new Ji,c=new Ol,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,O,k){let W=O.fog,q=k.geometry,G=S.isMeshStandardMaterial?O.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),H=et&&et.mapping===er?et.image.height:null,ut=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=_t!==void 0?_t.length:0,zt=0;q.morphAttributes.position!==void 0&&(zt=1),q.morphAttributes.normal!==void 0&&(zt=2),q.morphAttributes.color!==void 0&&(zt=3);let Yt,Qt,Zt,Y;if(ut){let Kt=vn[ut];Yt=Kt.vertexShader,Qt=Kt.fragmentShader}else Yt=S.vertexShader,Qt=S.fragmentShader,c.update(S),Zt=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);let tt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Rt=k.isInstancedMesh===!0,bt=k.isBatchedMesh===!0,Xt=!!S.map,ie=!!S.matcap,w=!!et,j=!!S.aoMap,$=!!S.lightMap,J=!!S.bumpMap,Z=!!S.normalMap,lt=!!S.displacementMap,nt=!!S.emissiveMap,ct=!!S.metalnessMap,Ot=!!S.roughnessMap,Ft=S.anisotropy>0,b=S.clearcoat>0,_=S.dispersion>0,F=S.iridescence>0,V=S.sheen>0,Q=S.transmission>0,X=Ft&&!!S.anisotropyMap,At=b&&!!S.clearcoatMap,ot=b&&!!S.clearcoatNormalMap,Et=b&&!!S.clearcoatRoughnessMap,Tt=F&&!!S.iridescenceMap,it=F&&!!S.iridescenceThicknessMap,gt=V&&!!S.sheenColorMap,Lt=V&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,pt=!!S.specularColorMap,Vt=!!S.specularIntensityMap,P=Q&&!!S.transmissionMap,at=Q&&!!S.thicknessMap,dt=!!S.gradientMap,Mt=!!S.alphaMap,st=S.alphaTest>0,K=!!S.alphaHash,wt=!!S.extensions,Bt=Un;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let se={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:Qt,defines:S.defines,customVertexShaderID:Zt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:bt,batchingColor:bt&&k._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&k.instanceColor!==null,instancingMorph:Rt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:di,alphaToCoverage:!!S.alphaToCoverage,map:Xt,matcap:ie,envMap:w,envMapMode:w&&et.mapping,envMapCubeUVHeight:H,aoMap:j,lightMap:$,bumpMap:J,normalMap:Z,displacementMap:d&&lt,emissiveMap:nt,normalMapObjectSpace:Z&&S.normalMapType===vh,normalMapTangentSpace:Z&&S.normalMapType===gl,metalnessMap:ct,roughnessMap:Ot,anisotropy:Ft,anisotropyMap:X,clearcoat:b,clearcoatMap:At,clearcoatNormalMap:ot,clearcoatRoughnessMap:Et,dispersion:_,iridescence:F,iridescenceMap:Tt,iridescenceThicknessMap:it,sheen:V,sheenColorMap:gt,sheenRoughnessMap:Lt,specularMap:Ct,specularColorMap:pt,specularIntensityMap:Vt,transmission:Q,transmissionMap:P,thicknessMap:at,gradientMap:dt,opaque:S.transparent===!1&&S.blending===Rn&&S.alphaToCoverage===!1,alphaMap:Mt,alphaTest:st,alphaHash:K,combine:S.combine,mapUv:Xt&&x(S.map.channel),aoMapUv:j&&x(S.aoMap.channel),lightMapUv:$&&x(S.lightMap.channel),bumpMapUv:J&&x(S.bumpMap.channel),normalMapUv:Z&&x(S.normalMap.channel),displacementMapUv:lt&&x(S.displacementMap.channel),emissiveMapUv:nt&&x(S.emissiveMap.channel),metalnessMapUv:ct&&x(S.metalnessMap.channel),roughnessMapUv:Ot&&x(S.roughnessMap.channel),anisotropyMapUv:X&&x(S.anisotropyMap.channel),clearcoatMapUv:At&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(S.sheenRoughnessMap.channel),specularMapUv:Ct&&x(S.specularMap.channel),specularColorMapUv:pt&&x(S.specularColorMap.channel),specularIntensityMapUv:Vt&&x(S.specularIntensityMap.channel),transmissionMapUv:P&&x(S.transmissionMap.channel),thicknessMapUv:at&&x(S.thicknessMap.channel),alphaMapUv:Mt&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Z||Ft),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Xt||Mt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Xt&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===jt,decodeVideoTextureEmissive:nt&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===jt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_n,flipSided:S.side===De,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&S.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(T(M,S),E(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function T(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function E(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let M=g[S.type],R;if(M){let O=vn[M];R=Ih.clone(O.uniforms)}else R=S.uniforms;return R}function C(S,M){let R;for(let O=0,k=h.length;O<k;O++){let W=h[O];if(W.cacheKey===M){R=W,++R.usedTimes;break}}return R===void 0&&(R=new I0(i,M,S,r),h.push(R)),R}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:L}}function L0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function iu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||U0),n.length>1&&n.sort(d||nu),s.length>1&&s.sort(d||nu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function N0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new iu,i.set(n,[a])):s>=r.length?(a=new iu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function F0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ht};break;case"SpotLight":e={position:new D,direction:new D,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function O0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var B0=0;function z0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k0(i){let t=new F0,e=O0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new he,a=new he;function o(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,T=0,E=0,y=0,C=0,A=0,I=0;l.sort(z0);for(let S=0,M=l.length;S<M;S++){let R=l[S],O=R.color,k=R.intensity,W=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*k,u+=O.g*k,d+=O.b*k;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],k);I++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let et=R.shadow,H=e.get(R);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=R.shadow.matrix,T++}n.directional[f]=G,f++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(O).multiplyScalar(k),G.distance=W,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[x]=G;let et=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,et.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=et.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=q,y++}x++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(O).multiplyScalar(k),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=G,m++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let et=R.shadow,H=e.get(R);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,H.shadowCameraNear=et.camera.near,H.shadowCameraFar=et.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,E++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(k),G.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==T||L.numPointShadows!==E||L.numSpotShadows!==y||L.numSpotMaps!==C||L.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=T,L.numPointShadows=E,L.numSpotShadows=y,L.numSpotMaps=C,L.numLightProbes=I,n.version=B0++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let E=l[p];if(E.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(E.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function su(i){let t=new k0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function V0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new su(i),t.set(s,[o])):r>=a.length?(o=new su(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var H0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function W0(i,t,e){let n=new Ki,s=new ht,r=new ht,a=new de,o=new jr({depthPacking:xh}),c=new ta,l={},h=e.maxTextureSize,u={[Cn]:De,[De]:Cn,[_n]:_n},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:H0,fragmentShader:G0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let p=this.type;this.render=function(A,I,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ln),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=p!==gn&&this.type===gn,W=p===gn&&this.type!==gn;for(let q=0,G=A.length;q<G;q++){let et=A[q],H=et.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ut=H.getFrameExtents();if(s.multiply(ut),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,H.mapSize.y=r.y)),H.map===null||k===!0||W===!0){let yt=this.type!==gn?{minFilter:Ae,magFilter:Ae}:{};H.map!==null&&H.map.dispose(),H.map=new pn(s.x,s.y,yt),H.map.texture.name=et.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let _t=H.getViewportCount();for(let yt=0;yt<_t;yt++){let zt=H.getViewport(yt);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),O.viewport(a),H.updateMatrices(et,yt),n=H.getFrustum(),y(I,L,H.camera,et,this.type)}H.isPointLightShadow!==!0&&this.type===gn&&T(H,L),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,R)};function T(A,I){let L=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,L,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,L,f,x,null)}function E(A,I,L,S){let M=null,R=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=L.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=M.uuid,k=I.uuid,W=l[O];W===void 0&&(W={},l[O]=W);let q=W[k];q===void 0&&(q=M.clone(),W[k]=q,I.addEventListener("dispose",C)),M=q}if(M.visible=I.visible,M.wireframe=I.wireframe,S===gn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=L}return M}function y(A,I,L,S,M){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let k=t.update(A),W=A.material;if(Array.isArray(W)){let q=k.groups;for(let G=0,et=q.length;G<et;G++){let H=q[G],ut=W[H.materialIndex];if(ut&&ut.visible){let _t=E(A,ut,S,M);A.onBeforeShadow(i,A,I,L,k,_t,H),i.renderBufferDirect(L,null,k,_t,A,H),A.onAfterShadow(i,A,I,L,k,_t,H)}}}else if(W.visible){let q=E(A,W,S,M);A.onBeforeShadow(i,A,I,L,k,q,null),i.renderBufferDirect(L,null,k,q,A,null),A.onAfterShadow(i,A,I,L,k,q,null)}}let O=A.children;for(let k=0,W=O.length;k<W;k++)y(O[k],I,L,S,M)}function C(A){A.target.removeEventListener("dispose",C);for(let L in l){let S=l[L],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var X0={[ua]:da,[fa]:ga,[pa]:_a,[ui]:ma,[da]:ua,[ga]:fa,[_a]:pa,[ma]:ui};function q0(i,t){function e(){let P=!1,at=new de,dt=null,Mt=new de(0,0,0,0);return{setMask:function(st){dt!==st&&!P&&(i.colorMask(st,st,st,st),dt=st)},setLocked:function(st){P=st},setClear:function(st,K,wt,Bt,se){se===!0&&(st*=Bt,K*=Bt,wt*=Bt),at.set(st,K,wt,Bt),Mt.equals(at)===!1&&(i.clearColor(st,K,wt,Bt),Mt.copy(at))},reset:function(){P=!1,dt=null,Mt.set(-1,0,0,0)}}}function n(){let P=!1,at=!1,dt=null,Mt=null,st=null;return{setReversed:function(K){if(at!==K){let wt=t.get("EXT_clip_control");K?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),at=K;let Bt=st;st=null,this.setClear(Bt)}},getReversed:function(){return at},setTest:function(K){K?tt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(K){dt!==K&&!P&&(i.depthMask(K),dt=K)},setFunc:function(K){if(at&&(K=X0[K]),Mt!==K){switch(K){case ua:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case ui:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=K}},setLocked:function(K){P=K},setClear:function(K){st!==K&&(at&&(K=1-K),i.clearDepth(K),st=K)},reset:function(){P=!1,dt=null,Mt=null,st=null,at=!1}}}function s(){let P=!1,at=null,dt=null,Mt=null,st=null,K=null,wt=null,Bt=null,se=null;return{setTest:function(Kt){P||(Kt?tt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Kt){at!==Kt&&!P&&(i.stencilMask(Kt),at=Kt)},setFunc:function(Kt,Mn,hn){(dt!==Kt||Mt!==Mn||st!==hn)&&(i.stencilFunc(Kt,Mn,hn),dt=Kt,Mt=Mn,st=hn)},setOp:function(Kt,Mn,hn){(K!==Kt||wt!==Mn||Bt!==hn)&&(i.stencilOp(Kt,Mn,hn),K=Kt,wt=Mn,Bt=hn)},setLocked:function(Kt){P=Kt},setClear:function(Kt){se!==Kt&&(i.clearStencil(Kt),se=Kt)},reset:function(){P=!1,at=null,dt=null,Mt=null,st=null,K=null,wt=null,Bt=null,se=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,E=null,y=null,C=null,A=null,I=new Ht(0,0,0),L=0,S=!1,M=null,R=null,O=null,k=null,W=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=et>=1):H.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=et>=2);let ut=null,_t={},yt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Yt=new de().fromArray(yt),Qt=new de().fromArray(zt);function Zt(P,at,dt,Mt){let st=new Uint8Array(4),K=i.createTexture();i.bindTexture(P,K),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<dt;wt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(at+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return K}let Y={};Y[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(ui),J(!1),Z(nl),tt(i.CULL_FACE),j(Ln);function tt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function vt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Rt(P,at){return u[P]!==at?(i.bindFramebuffer(P,at),u[P]=at,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function bt(P,at){let dt=f,Mt=!1;if(P){dt=d.get(at),dt===void 0&&(dt=[],d.set(at,dt));let st=P.textures;if(dt.length!==st.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let K=0,wt=st.length;K<wt;K++)dt[K]=i.COLOR_ATTACHMENT0+K;dt.length=st.length,Mt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(dt)}function Xt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let ie={[Xn]:i.FUNC_ADD,[Wc]:i.FUNC_SUBTRACT,[Xc]:i.FUNC_REVERSE_SUBTRACT};ie[qc]=i.MIN,ie[Yc]=i.MAX;let w={[Zc]:i.ZERO,[Jc]:i.ONE,[$c]:i.SRC_COLOR,[Br]:i.SRC_ALPHA,[nh]:i.SRC_ALPHA_SATURATE,[th]:i.DST_COLOR,[Qc]:i.DST_ALPHA,[Kc]:i.ONE_MINUS_SRC_COLOR,[zr]:i.ONE_MINUS_SRC_ALPHA,[eh]:i.ONE_MINUS_DST_COLOR,[jc]:i.ONE_MINUS_DST_ALPHA,[ih]:i.CONSTANT_COLOR,[sh]:i.ONE_MINUS_CONSTANT_COLOR,[rh]:i.CONSTANT_ALPHA,[ah]:i.ONE_MINUS_CONSTANT_ALPHA};function j(P,at,dt,Mt,st,K,wt,Bt,se,Kt){if(P===Ln){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),P!==Gc){if(P!==m||Kt!==S){if((p!==Xn||y!==Xn)&&(i.blendEquation(i.FUNC_ADD),p=Xn,y=Xn),Kt)switch(P){case Rn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tr:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}T=null,E=null,C=null,A=null,I.set(0,0,0),L=0,m=P,S=Kt}return}st=st||at,K=K||dt,wt=wt||Mt,(at!==p||st!==y)&&(i.blendEquationSeparate(ie[at],ie[st]),p=at,y=st),(dt!==T||Mt!==E||K!==C||wt!==A)&&(i.blendFuncSeparate(w[dt],w[Mt],w[K],w[wt]),T=dt,E=Mt,C=K,A=wt),(Bt.equals(I)===!1||se!==L)&&(i.blendColor(Bt.r,Bt.g,Bt.b,se),I.copy(Bt),L=se),m=P,S=!1}function $(P,at){P.side===_n?vt(i.CULL_FACE):tt(i.CULL_FACE);let dt=P.side===De;at&&(dt=!dt),J(dt),P.blending===Rn&&P.transparent===!1?j(Ln):j(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Mt=P.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),nt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function Z(P){P!==kc?(tt(i.CULL_FACE),P!==R&&(P===nl?i.cullFace(i.BACK):P===Vc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),R=P}function lt(P){P!==O&&(G&&i.lineWidth(P),O=P)}function nt(P,at,dt){P?(tt(i.POLYGON_OFFSET_FILL),(k!==at||W!==dt)&&(i.polygonOffset(at,dt),k=at,W=dt)):vt(i.POLYGON_OFFSET_FILL)}function ct(P){P?tt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Ot(P){P===void 0&&(P=i.TEXTURE0+q-1),ut!==P&&(i.activeTexture(P),ut=P)}function Ft(P,at,dt){dt===void 0&&(ut===null?dt=i.TEXTURE0+q-1:dt=ut);let Mt=_t[dt];Mt===void 0&&(Mt={type:void 0,texture:void 0},_t[dt]=Mt),(Mt.type!==P||Mt.texture!==at)&&(ut!==dt&&(i.activeTexture(dt),ut=dt),i.bindTexture(P,at||Y[P]),Mt.type=P,Mt.texture=at)}function b(){let P=_t[ut];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function V(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Et(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Tt(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function it(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(P){Yt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Yt.copy(P))}function Lt(P){Qt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Qt.copy(P))}function Ct(P,at){let dt=l.get(at);dt===void 0&&(dt=new WeakMap,l.set(at,dt));let Mt=dt.get(P);Mt===void 0&&(Mt=i.getUniformBlockIndex(at,P.name),dt.set(P,Mt))}function pt(P,at){let Mt=l.get(at).get(P);c.get(at)!==Mt&&(i.uniformBlockBinding(at,Mt,P.__bindingPointIndex),c.set(at,Mt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,_t={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,E=null,y=null,C=null,A=null,I=new Ht(0,0,0),L=0,S=!1,M=null,R=null,O=null,k=null,W=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:vt,bindFramebuffer:Rt,drawBuffers:bt,useProgram:Xt,setBlending:j,setMaterial:$,setFlipSided:J,setCullFace:Z,setLineWidth:lt,setPolygonOffset:nt,setScissorTest:ct,activeTexture:Ot,bindTexture:Ft,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:Tt,texImage3D:it,updateUBOMapping:Ct,uniformBlockBinding:pt,texStorage2D:ot,texStorage3D:Et,texSubImage2D:V,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:At,scissor:gt,viewport:Lt,reset:Vt}}function Y0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return f?new OffscreenCanvas(b,_):As("canvas")}function x(b,_,F){let V=1,Q=Ft(b);if((Q.width>F||Q.height>F)&&(V=F/Math.max(Q.width,Q.height)),V<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let X=Math.floor(V*Q.width),At=Math.floor(V*Q.height);u===void 0&&(u=g(X,At));let ot=_?g(X,At):u;return ot.width=X,ot.height=At,ot.getContext("2d").drawImage(b,0,0,X,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+At+")."),ot}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,_,F,V,Q=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let X=_;if(_===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),_===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){let At=Q?Ts:Jt.getTransfer(V);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=At===jt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(b,_){let F;return b?_===null||_===jn||_===rs?F=i.DEPTH24_STENCIL8:_===Je?F=i.DEPTH32F_STENCIL8:_===is&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===jn||_===rs?F=i.DEPTH_COMPONENT24:_===Je?F=i.DEPTH_COMPONENT32F:_===is&&(F=i.DEPTH_COMPONENT16),F}function C(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ae&&b.minFilter!==en?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function A(b){let _=b.target;_.removeEventListener("dispose",A),L(_),_.isVideoTexture&&h.delete(_)}function I(b){let _=b.target;_.removeEventListener("dispose",I),M(_)}function L(b){let _=n.get(b);if(_.__webglInit===void 0)return;let F=b.source,V=d.get(F);if(V){let Q=V[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(b),Object.keys(V).length===0&&d.delete(F)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let F=b.source,V=d.get(F);delete V[_.__cacheKey],a.memory.textures--}function M(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let Q=0;Q<_.__webglFramebuffer[V].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[V][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)i.deleteFramebuffer(_.__webglFramebuffer[V]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=b.textures;for(let V=0,Q=F.length;V<Q;V++){let X=n.get(F[V]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[V])}n.remove(b)}let R=0;function O(){R=0}function k(){let b=R;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),R+=1,b}function W(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function q(b,_){let F=n.get(b);if(b.isVideoTexture&&ct(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){let V=b.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,b,_);return}}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function G(b,_){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Y(F,b,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function et(b,_){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Y(F,b,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function H(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){tt(F,b,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let ut={[Gi]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},_t={[Ae]:i.NEAREST,[gh]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},yt={[yh]:i.NEVER,[wh]:i.ALWAYS,[Mh]:i.LESS,[_l]:i.LEQUAL,[Sh]:i.EQUAL,[Th]:i.GEQUAL,[bh]:i.GREATER,[Eh]:i.NOTEQUAL};function zt(b,_){if(_.type===Je&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===en||_.magFilter===va||_.magFilter===nr||_.magFilter===xn||_.minFilter===en||_.minFilter===va||_.minFilter===nr||_.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ut[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ut[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ut[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,_t[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,_t[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,yt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ae||_.minFilter!==nr&&_.minFilter!==xn||_.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Yt(b,_){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",A));let V=_.source,Q=d.get(V);Q===void 0&&(Q={},d.set(V,Q));let X=W(_);if(X!==b.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[X].usedTimes++;let At=Q[b.__cacheKey];At!==void 0&&(Q[b.__cacheKey].usedTimes--,At.usedTimes===0&&S(_)),b.__cacheKey=X,b.__webglTexture=Q[X].texture}return F}function Qt(b,_,F){return Math.floor(Math.floor(b/F)/_)}function Zt(b,_,F,V){let X=b.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,V,_.data);else{X.sort((it,gt)=>it.start-gt.start);let At=0;for(let it=1;it<X.length;it++){let gt=X[At],Lt=X[it],Ct=gt.start+gt.count,pt=Qt(Lt.start,_.width,4),Vt=Qt(gt.start,_.width,4);Lt.start<=Ct+1&&pt===Vt&&Qt(Lt.start+Lt.count-1,_.width,4)===pt?gt.count=Math.max(gt.count,Lt.start+Lt.count-gt.start):(++At,X[At]=Lt)}X.length=At+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let it=0,gt=X.length;it<gt;it++){let Lt=X[it],Ct=Math.floor(Lt.start/4),pt=Math.ceil(Lt.count/4),Vt=Ct%_.width,P=Math.floor(Ct/_.width),at=pt,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),e.texSubImage2D(i.TEXTURE_2D,0,Vt,P,at,dt,F,V,_.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Y(b,_,F){let V=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=i.TEXTURE_3D);let Q=Yt(b,_),X=_.source;e.bindTexture(V,b.__webglTexture,i.TEXTURE0+F);let At=n.get(X);if(X.version!==At.__version||Q===!0){e.activeTexture(i.TEXTURE0+F);let ot=Jt.getPrimaries(Jt.workingColorSpace),Et=_.colorSpace===Nn?null:Jt.getPrimaries(_.colorSpace),Tt=_.colorSpace===Nn||ot===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let it=x(_.image,!1,s.maxTextureSize);it=Ot(_,it);let gt=r.convert(_.format,_.colorSpace),Lt=r.convert(_.type),Ct=E(_.internalFormat,gt,Lt,_.colorSpace,_.isVideoTexture);zt(V,_);let pt,Vt=_.mipmaps,P=_.isVideoTexture!==!0,at=At.__version===void 0||Q===!0,dt=X.dataReady,Mt=C(_,it);if(_.isDepthTexture)Ct=y(_.format===as,_.type),at&&(P?e.texStorage2D(i.TEXTURE_2D,1,Ct,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,gt,Lt,null));else if(_.isDataTexture)if(Vt.length>0){P&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,Ct,Vt[0].width,Vt[0].height);for(let st=0,K=Vt.length;st<K;st++)pt=Vt[st],P?dt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Lt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Ct,pt.width,pt.height,0,gt,Lt,pt.data);_.generateMipmaps=!1}else P?(at&&e.texStorage2D(i.TEXTURE_2D,Mt,Ct,it.width,it.height),dt&&Zt(_,it,gt,Lt)):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,gt,Lt,it.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Ct,Vt[0].width,Vt[0].height,it.depth);for(let st=0,K=Vt.length;st<K;st++)if(pt=Vt[st],_.format!==Fe)if(gt!==null)if(P){if(dt)if(_.layerUpdates.size>0){let wt=wl(pt.width,pt.height,_.format,_.type);for(let Bt of _.layerUpdates){let se=pt.data.subarray(Bt*wt/pt.data.BYTES_PER_ELEMENT,(Bt+1)*wt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Bt,pt.width,pt.height,1,gt,se)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,it.depth,gt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Ct,pt.width,pt.height,it.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,it.depth,gt,Lt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Ct,pt.width,pt.height,it.depth,0,gt,Lt,pt.data)}else{P&&at&&e.texStorage2D(i.TEXTURE_2D,Mt,Ct,Vt[0].width,Vt[0].height);for(let st=0,K=Vt.length;st<K;st++)pt=Vt[st],_.format!==Fe?gt!==null?P?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?dt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Lt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Ct,pt.width,pt.height,0,gt,Lt,pt.data)}else if(_.isDataArrayTexture)if(P){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Ct,it.width,it.height,it.depth),dt)if(_.layerUpdates.size>0){let st=wl(it.width,it.height,_.format,_.type);for(let K of _.layerUpdates){let wt=it.data.subarray(K*st/it.data.BYTES_PER_ELEMENT,(K+1)*st/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,gt,Lt,wt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Lt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,it.width,it.height,it.depth,0,gt,Lt,it.data);else if(_.isData3DTexture)P?(at&&e.texStorage3D(i.TEXTURE_3D,Mt,Ct,it.width,it.height,it.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Lt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,it.width,it.height,it.depth,0,gt,Lt,it.data);else if(_.isFramebufferTexture){if(at)if(P)e.texStorage2D(i.TEXTURE_2D,Mt,Ct,it.width,it.height);else{let st=it.width,K=it.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Ct,st,K,0,gt,Lt,null),st>>=1,K>>=1}}else if(Vt.length>0){if(P&&at){let st=Ft(Vt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Ct,st.width,st.height)}for(let st=0,K=Vt.length;st<K;st++)pt=Vt[st],P?dt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,gt,Lt,pt):e.texImage2D(i.TEXTURE_2D,st,Ct,gt,Lt,pt);_.generateMipmaps=!1}else if(P){if(at){let st=Ft(it);e.texStorage2D(i.TEXTURE_2D,Mt,Ct,st.width,st.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Lt,it)}else e.texImage2D(i.TEXTURE_2D,0,Ct,gt,Lt,it);m(_)&&p(V),At.__version=X.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function tt(b,_,F){if(_.image.length!==6)return;let V=Yt(b,_),Q=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+F);let X=n.get(Q);if(Q.version!==X.__version||V===!0){e.activeTexture(i.TEXTURE0+F);let At=Jt.getPrimaries(Jt.workingColorSpace),ot=_.colorSpace===Nn?null:Jt.getPrimaries(_.colorSpace),Et=_.colorSpace===Nn||At===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Tt=_.isCompressedTexture||_.image[0].isCompressedTexture,it=_.image[0]&&_.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!Tt&&!it?gt[K]=x(_.image[K],!0,s.maxCubemapSize):gt[K]=it?_.image[K].image:_.image[K],gt[K]=Ot(_,gt[K]);let Lt=gt[0],Ct=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),Vt=E(_.internalFormat,Ct,pt,_.colorSpace),P=_.isVideoTexture!==!0,at=X.__version===void 0||V===!0,dt=Q.dataReady,Mt=C(_,Lt);zt(i.TEXTURE_CUBE_MAP,_);let st;if(Tt){P&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Vt,Lt.width,Lt.height);for(let K=0;K<6;K++){st=gt[K].mipmaps;for(let wt=0;wt<st.length;wt++){let Bt=st[wt];_.format!==Fe?Ct!==null?P?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,0,0,Bt.width,Bt.height,Ct,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,Vt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,0,0,Bt.width,Bt.height,Ct,pt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,Vt,Bt.width,Bt.height,0,Ct,pt,Bt.data)}}}else{if(st=_.mipmaps,P&&at){st.length>0&&Mt++;let K=Ft(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Vt,K.width,K.height)}for(let K=0;K<6;K++)if(it){P?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,Ct,pt,gt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,gt[K].width,gt[K].height,0,Ct,pt,gt[K].data);for(let wt=0;wt<st.length;wt++){let se=st[wt].image[K].image;P?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,0,0,se.width,se.height,Ct,pt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,Vt,se.width,se.height,0,Ct,pt,se.data)}}else{P?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,pt,gt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,Ct,pt,gt[K]);for(let wt=0;wt<st.length;wt++){let Bt=st[wt];P?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,0,0,Ct,pt,Bt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,Vt,Ct,pt,Bt.image[K])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),X.__version=Q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function vt(b,_,F,V,Q,X){let At=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),Et=E(F.internalFormat,At,ot,F.colorSpace),Tt=n.get(_),it=n.get(F);if(it.__renderTarget=_,!Tt.__hasExternalTextures){let gt=Math.max(1,_.width>>X),Lt=Math.max(1,_.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,X,Et,gt,Lt,_.depth,0,At,ot,null):e.texImage2D(Q,X,Et,gt,Lt,0,At,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),nt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Q,it.__webglTexture,0,lt(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,Q,it.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(b,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let V=_.depthTexture,Q=V&&V.isDepthTexture?V.type:null,X=y(_.stencilBuffer,Q),At=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=lt(_);nt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,X,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,b)}else{let V=_.textures;for(let Q=0;Q<V.length;Q++){let X=V[Q],At=r.convert(X.format,X.colorSpace),ot=r.convert(X.type),Et=E(X.internalFormat,At,ot,X.colorSpace),Tt=lt(_);F&&nt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,Et,_.width,_.height):nt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,Et,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Et,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(_.depthTexture);V.__renderTarget=_,(!V.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),q(_.depthTexture,0);let Q=V.__webglTexture,X=lt(_);if(_.depthTexture.format===Wi)nt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===as)nt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Xt(b){let _=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let V=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",Q)};V.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=V}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let V=b.texture.mipmaps;V&&V.length>0?bt(_.__webglFramebuffer[0],b):bt(_.__webglFramebuffer,b)}else if(F){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=i.createRenderbuffer(),Rt(_.__webglDepthbuffer[V],b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else{let V=b.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Rt(_.__webglDepthbuffer,b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(b,_,F){let V=n.get(b);_!==void 0&&vt(V.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Xt(b)}function w(b){let _=b.texture,F=n.get(b),V=n.get(_);b.addEventListener("dispose",I);let Q=b.textures,X=b.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=_.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let Et=0;Et<_.mipmaps.length;Et++)F.__webglFramebuffer[ot][Et]=i.createFramebuffer()}else F.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)F.__webglFramebuffer[ot]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(At)for(let ot=0,Et=Q.length;ot<Et;ot++){let Tt=n.get(Q[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&nt(b)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){let Et=Q[ot];F.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ot]);let Tt=r.convert(Et.format,Et.colorSpace),it=r.convert(Et.type),gt=E(Et.internalFormat,Tt,it,Et.colorSpace,b.isXRRenderTarget===!0),Lt=lt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,gt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,F.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(F.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),zt(i.TEXTURE_CUBE_MAP,_);for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)vt(F.__webglFramebuffer[ot][Et],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et);else vt(F.__webglFramebuffer[ot],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ot=0,Et=Q.length;ot<Et;ot++){let Tt=Q[ot],it=n.get(Tt),gt=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(gt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,it.__webglTexture),zt(gt,Tt),vt(F.__webglFramebuffer,b,Tt,i.COLOR_ATTACHMENT0+ot,gt,0),m(Tt)&&p(gt)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ot=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,V.__webglTexture),zt(ot,_),_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)vt(F.__webglFramebuffer[Et],b,_,i.COLOR_ATTACHMENT0,ot,Et);else vt(F.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,ot,0);m(_)&&p(ot),e.unbindTexture()}b.depthBuffer&&Xt(b)}function j(b){let _=b.textures;for(let F=0,V=_.length;F<V;F++){let Q=_[F];if(m(Q)){let X=T(b),At=n.get(Q).__webglTexture;e.bindTexture(X,At),p(X),e.unbindTexture()}}}let $=[],J=[];function Z(b){if(b.samples>0){if(nt(b)===!1){let _=b.textures,F=b.width,V=b.height,Q=i.COLOR_BUFFER_BIT,X=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(b),ot=_.length>1;if(ot)for(let Tt=0;Tt<_.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let Et=b.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<_.length;Tt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let it=n.get(_[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,F,V,0,0,F,V,Q,i.NEAREST),c===!0&&($.length=0,J.length=0,$.push(i.COLOR_ATTACHMENT0+Tt),b.depthBuffer&&b.resolveDepthBuffer===!1&&($.push(X),J.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<_.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let it=n.get(_[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function lt(b){return Math.min(s.maxSamples,b.samples)}function nt(b){let _=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ct(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function Ot(b,_){let F=b.colorSpace,V=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==di&&F!==Nn&&(Jt.getTransfer(F)===jt?(V!==Fe||Q!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Ft(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=H,this.rebindTextures=ie,this.setupRenderTarget=w,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=nt}function Z0(i,t){function e(n,s=Nn){let r,a=Jt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ll)return i.BYTE;if(n===cl)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Je)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===dl)return i.ALPHA;if(n===fl)return i.RGB;if(n===Fe)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===ml)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===La)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Ka||n===Qa||n===ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var J0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Os(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:J0,fragmentShader:$0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kl=class extends In{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new zl,p={},T=e.getContextAttributes(),E=null,y=null,C=[],A=[],I=new ht,L=null,S=new we;S.viewport=new de;let M=new we;M.viewport=new de;let R=[S,M],O=new ha,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=C[Y];return tt===void 0&&(tt=new $i,C[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=C[Y];return tt===void 0&&(tt=new $i,C[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=C[Y];return tt===void 0&&(tt=new $i,C[Y]=tt),tt.getHandSpace()};function q(Y){let tt=A.indexOf(Y.inputSource);if(tt===-1)return;let vt=C[tt];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,l||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",et);for(let Y=0;Y<C.length;Y++){let tt=A[Y];tt!==null&&(A[Y]=null,C[Y].disconnect(tt))}k=null,W=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(E),f=null,d=null,u=null,s=null,y=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",et),T.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Rt=null,bt=null;T.depth&&(bt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=T.stencil?as:Wi,Rt=T.stencil?rs:jn);let Xt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new pn(d.textureWidth,d.textureHeight,{format:Fe,type:rn,depthTexture:new Fs(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pn(f.framebufferWidth,f.framebufferHeight,{format:Fe,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Y){for(let tt=0;tt<Y.removed.length;tt++){let vt=Y.removed[tt],Rt=A.indexOf(vt);Rt>=0&&(A[Rt]=null,C[Rt].disconnect(vt))}for(let tt=0;tt<Y.added.length;tt++){let vt=Y.added[tt],Rt=A.indexOf(vt);if(Rt===-1){for(let Xt=0;Xt<C.length;Xt++)if(Xt>=A.length){A.push(vt),Rt=Xt;break}else if(A[Xt]===null){A[Xt]=vt,Rt=Xt;break}if(Rt===-1)break}let bt=C[Rt];bt&&bt.connect(vt)}}let H=new D,ut=new D;function _t(Y,tt,vt){H.setFromMatrixPosition(tt.matrixWorld),ut.setFromMatrixPosition(vt.matrixWorld);let Rt=H.distanceTo(ut),bt=tt.projectionMatrix.elements,Xt=vt.projectionMatrix.elements,ie=bt[14]/(bt[10]-1),w=bt[14]/(bt[10]+1),j=(bt[9]+1)/bt[5],$=(bt[9]-1)/bt[5],J=(bt[8]-1)/bt[0],Z=(Xt[8]+1)/Xt[0],lt=ie*J,nt=ie*Z,ct=Rt/(-J+Z),Ot=ct*-J;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ot),Y.translateZ(ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Ft=ie+ct,b=w+ct,_=lt-Ot,F=nt+(Rt-Ot),V=j*w/b*Ft,Q=$*w/b*Ft;Y.projectionMatrix.makePerspective(_,F,V,Q,Ft,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function yt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,vt=Y.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),O.near=M.near=S.near=tt,O.far=M.far=S.far=vt,(k!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,W=O.far),O.layers.mask=Y.layers.mask|6,S.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let Rt=Y.parent,bt=O.cameras;yt(O,Rt);for(let Xt=0;Xt<bt.length;Xt++)yt(bt[Xt],Rt);bt.length===2?_t(O,S,M):O.projectionMatrix.copy(S.projectionMatrix),zt(Y,O,Rt)};function zt(Y,tt,vt){vt===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return p[Y]};let Yt=null;function Qt(Y,tt){if(h=tt.getViewerPose(l||a),g=tt,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Rt=!1;vt.length!==O.cameras.length&&(O.cameras.length=0,Rt=!0);for(let w=0;w<vt.length;w++){let j=vt[w],$=null;if(f!==null)$=f.getViewport(j);else{let Z=u.getViewSubImage(d,j);$=Z.viewport,w===0&&(t.setRenderTargetTextures(y,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(y))}let J=R[w];J===void 0&&(J=new we,J.layers.enable(w),J.viewport=new de,R[w]=J),J.matrix.fromArray(j.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(j.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set($.x,$.y,$.width,$.height),w===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Rt===!0&&O.cameras.push(J)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let w=u.getDepthInformation(vt[0]);w&&w.isValid&&w.texture&&m.init(w,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let w=0;w<vt.length;w++){let j=vt[w].camera;if(j){let $=p[j];$||($=new Os,p[j]=$);let J=u.getCameraImage(j);$.sourceTexture=J}}}}for(let vt=0;vt<C.length;vt++){let Rt=A[vt],bt=C[vt];Rt!==null&&bt!==void 0&&bt.update(Rt,tt,l||a)}Yt&&Yt(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Zt=new ru;Zt.setAnimationLoop(Qt),this.setAnimationLoop=function(Y){Yt=Y},this.dispose=function(){}}},Mi=new nn,K0=new he;function Q0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,T,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===De&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===De&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),E=T.envMap,y=T.envMapRotation;E&&(m.envMap.value=E,Mi.copy(y),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(Mi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===De&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,E){let y=E.program;n.uniformBlockBinding(T,y)}function l(T,E){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));let C=E.program;n.updateUBOMapping(T,C);let A=t.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){let E=u();T.__bindingPointIndex=E;let y=i.createBuffer(),C=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let E=s[T.id],y=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,I=y.length;A<I;A++){let L=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,M=L.length;S<M;S++){let R=L[S];if(f(R,A,S,C)===!0){let O=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],W=0;for(let q=0;q<k.length;q++){let G=k[q],et=x(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,O+W,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,W),W+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,E,y,C){let A=T.value,I=E+"_"+y;if(C[I]===void 0)return typeof A=="number"||typeof A=="boolean"?C[I]=A:C[I]=A.clone(),!0;{let L=C[I];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return C[I]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(T){let E=T.uniforms,y=0,C=16;for(let I=0,L=E.length;I<L;I++){let S=Array.isArray(E[I])?E[I]:[E[I]];for(let M=0,R=S.length;M<R;M++){let O=S[M],k=Array.isArray(O.value)?O.value:[O.value];for(let W=0,q=k.length;W<q;W++){let G=k[W],et=x(G),H=y%C,ut=H%et.boundary,_t=H+ut;y+=ut,_t!==0&&C-_t<et.storage&&(y+=C-_t),O.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=et.storage}}}let A=y%C;return A>0&&(y+=C-A),T.__size=y,T.__cache={},this}function x(T){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){let E=T.target;E.removeEventListener("dispose",m);let y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var so=class{constructor(t={}){let{canvas:e=Ah(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,T=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Me;let A=0,I=0,L=null,S=-1,M=null,R=new de,O=new de,k=null,W=new Ht(0),q=0,G=e.width,et=e.height,H=1,ut=null,_t=null,yt=new de(0,0,G,et),zt=new de(0,0,G,et),Yt=!1,Qt=new Ki,Zt=!1,Y=!1,tt=new he,vt=new D,Rt=new de,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function ie(){return L===null?H:1}let w=n;function j(v,U){return e.getContext(v,U)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",st,!1),w===null){let U="webgl2";if(w=j(U,v),w===null)throw j(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let $,J,Z,lt,nt,ct,Ot,Ft,b,_,F,V,Q,X,At,ot,Et,Tt,it,gt,Lt,Ct,pt,Vt;function P(){$=new _g(w),$.init(),Ct=new Z0(w,$),J=new hg(w,$,t,Ct),Z=new q0(w,$),J.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),lt=new yg(w),nt=new L0,ct=new Y0(w,$,Z,nt,J,Ct,lt),Ot=new dg(y),Ft=new gg(y),b=new wf(w),pt=new lg(w,b),_=new xg(w,b,lt,pt),F=new Sg(w,_,b,lt),it=new Mg(w,J,ct),ot=new ug(nt),V=new D0(y,Ot,Ft,$,J,pt,ot),Q=new Q0(y,nt),X=new N0,At=new V0($),Tt=new og(y,Ot,Ft,Z,F,f,c),Et=new W0(y,F,J),Vt=new j0(w,lt,J,Z),gt=new cg(w,$,lt),Lt=new vg(w,$,lt),lt.programs=V.programs,y.capabilities=J,y.extensions=$,y.properties=nt,y.renderLists=X,y.shadowMap=Et,y.state=Z,y.info=lt}P();let at=new kl(y,w);this.xr=at,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let v=$.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=$.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(v){v!==void 0&&(H=v,this.setSize(G,et,!1))},this.getSize=function(v){return v.set(G,et)},this.setSize=function(v,U,B=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=v,et=U,e.width=Math.floor(v*H),e.height=Math.floor(U*H),B===!0&&(e.style.width=v+"px",e.style.height=U+"px"),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(G*H,et*H).floor()},this.setDrawingBufferSize=function(v,U,B){G=v,et=U,H=B,e.width=Math.floor(v*B),e.height=Math.floor(U*B),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(yt)},this.setViewport=function(v,U,B,z){v.isVector4?yt.set(v.x,v.y,v.z,v.w):yt.set(v,U,B,z),Z.viewport(R.copy(yt).multiplyScalar(H).round())},this.getScissor=function(v){return v.copy(zt)},this.setScissor=function(v,U,B,z){v.isVector4?zt.set(v.x,v.y,v.z,v.w):zt.set(v,U,B,z),Z.scissor(O.copy(zt).multiplyScalar(H).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(v){Z.setScissorTest(Yt=v)},this.setOpaqueSort=function(v){ut=v},this.setTransparentSort=function(v){_t=v},this.getClearColor=function(v){return v.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,B=!0){let z=0;if(v){let N=!1;if(L!==null){let rt=L.texture.format;N=rt===Ta||rt===Ea||rt===ba}if(N){let rt=L.texture.type,mt=rt===rn||rt===jn||rt===is||rt===rs||rt===Ma||rt===Sa,St=Tt.getClearColor(),xt=Tt.getClearAlpha(),Dt=St.r,Ut=St.g,It=St.b;mt?(g[0]=Dt,g[1]=Ut,g[2]=It,g[3]=xt,w.clearBufferuiv(w.COLOR,0,g)):(x[0]=Dt,x[1]=Ut,x[2]=It,x[3]=xt,w.clearBufferiv(w.COLOR,0,x))}else z|=w.COLOR_BUFFER_BIT}U&&(z|=w.DEPTH_BUFFER_BIT),B&&(z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Tt.dispose(),X.dispose(),At.dispose(),nt.dispose(),Ot.dispose(),Ft.dispose(),F.dispose(),pt.dispose(),Vt.dispose(),V.dispose(),at.dispose(),at.removeEventListener("sessionstart",hn),at.removeEventListener("sessionend",ic),si.stop()};function dt(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let v=lt.autoReset,U=Et.enabled,B=Et.autoUpdate,z=Et.needsUpdate,N=Et.type;P(),lt.autoReset=v,Et.enabled=U,Et.autoUpdate=B,Et.needsUpdate=z,Et.type=N}function st(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function K(v){let U=v.target;U.removeEventListener("dispose",K),wt(U)}function wt(v){Bt(v),nt.remove(v)}function Bt(v){let U=nt.get(v).programs;U!==void 0&&(U.forEach(function(B){V.releaseProgram(B)}),v.isShaderMaterial&&V.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,B,z,N,rt){U===null&&(U=bt);let mt=N.isMesh&&N.matrixWorld.determinant()<0,St=Fu(v,U,B,z,N);Z.setMaterial(z,mt);let xt=B.index,Dt=1;if(z.wireframe===!0){if(xt=_.getWireframeAttribute(B),xt===void 0)return;Dt=2}let Ut=B.drawRange,It=B.attributes.position,qt=Ut.start*Dt,ee=(Ut.start+Ut.count)*Dt;rt!==null&&(qt=Math.max(qt,rt.start*Dt),ee=Math.min(ee,(rt.start+rt.count)*Dt)),xt!==null?(qt=Math.max(qt,0),ee=Math.min(ee,xt.count)):It!=null&&(qt=Math.max(qt,0),ee=Math.min(ee,It.count));let fe=ee-qt;if(fe<0||fe===1/0)return;pt.setup(N,z,St,B,xt);let re,ne=gt;if(xt!==null&&(re=b.get(xt),ne=Lt,ne.setIndex(re)),N.isMesh)z.wireframe===!0?(Z.setLineWidth(z.wireframeLinewidth*ie()),ne.setMode(w.LINES)):ne.setMode(w.TRIANGLES);else if(N.isLine){let Pt=z.linewidth;Pt===void 0&&(Pt=1),Z.setLineWidth(Pt*ie()),N.isLineSegments?ne.setMode(w.LINES):N.isLineLoop?ne.setMode(w.LINE_LOOP):ne.setMode(w.LINE_STRIP)}else N.isPoints?ne.setMode(w.POINTS):N.isSprite&&ne.setMode(w.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($.get("WEBGL_multi_draw"))ne.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Pt=N._multiDrawStarts,oe=N._multiDrawCounts,$t=N._multiDrawCount,Be=xt?b.get(xt).bytesPerElement:1,wi=nt.get(z).currentProgram.getUniforms();for(let ze=0;ze<$t;ze++)wi.setValue(w,"_gl_DrawID",ze),ne.render(Pt[ze]/Be,oe[ze])}else if(N.isInstancedMesh)ne.renderInstances(qt,fe,N.count);else if(B.isInstancedBufferGeometry){let Pt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,oe=Math.min(B.instanceCount,Pt);ne.renderInstances(qt,fe,oe)}else ne.render(qt,fe)};function se(v,U,B){v.transparent===!0&&v.side===_n&&v.forceSinglePass===!1?(v.side=De,v.needsUpdate=!0,fr(v,U,B),v.side=Cn,v.needsUpdate=!0,fr(v,U,B),v.side=_n):fr(v,U,B)}this.compile=function(v,U,B=null){B===null&&(B=v),p=At.get(B),p.init(U),E.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),v!==B&&v.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let z=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let rt=N.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let St=rt[mt];se(St,B,N),z.add(St)}else se(rt,B,N),z.add(rt)}),p=E.pop(),z},this.compileAsync=function(v,U,B=null){let z=this.compile(v,U,B);return new Promise(N=>{function rt(){if(z.forEach(function(mt){nt.get(mt).currentProgram.isReady()&&z.delete(mt)}),z.size===0){N(v);return}setTimeout(rt,10)}$.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Kt=null;function Mn(v){Kt&&Kt(v)}function hn(){si.stop()}function ic(){si.start()}let si=new ru;si.setAnimationLoop(Mn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(v){Kt=v,at.setAnimationLoop(v),v===null?si.stop():si.start()},at.addEventListener("sessionstart",hn),at.addEventListener("sessionend",ic),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,U,L),p=At.get(v,E.length),p.init(U),E.push(p),tt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Qt.setFromProjectionMatrix(tt,tn,U.reversedDepth),Y=this.localClippingEnabled,Zt=ot.init(this.clippingPlanes,Y),m=X.get(v,T.length),m.init(),T.push(m),at.enabled===!0&&at.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&mo(rt,U,-1/0,y.sortObjects)}mo(v,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ut,_t),Xt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Xt&&Tt.addToRenderList(m,v),this.info.render.frame++,Zt===!0&&ot.beginShadows();let B=p.state.shadowsArray;Et.render(B,v,U),Zt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let rt=U.cameras;if(N.length>0)for(let mt=0,St=rt.length;mt<St;mt++){let xt=rt[mt];rc(z,N,v,xt)}Xt&&Tt.render(v);for(let mt=0,St=rt.length;mt<St;mt++){let xt=rt[mt];sc(m,v,xt,xt.viewport)}}else N.length>0&&rc(z,N,v,U),Xt&&Tt.render(v),sc(m,v,U);L!==null&&I===0&&(ct.updateMultisampleRenderTarget(L),ct.updateRenderTargetMipmap(L)),v.isScene===!0&&v.onAfterRender(y,v,U),pt.resetDefaultState(),S=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],Zt===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function mo(v,U,B,z){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)B=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)p.pushLight(v),v.castShadow&&p.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Qt.intersectsSprite(v)){z&&Rt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(tt);let mt=F.update(v),St=v.material;St.visible&&m.push(v,mt,St,B,Rt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Qt.intersectsObject(v))){let mt=F.update(v),St=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Rt.copy(v.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Rt.copy(mt.boundingSphere.center)),Rt.applyMatrix4(v.matrixWorld).applyMatrix4(tt)),Array.isArray(St)){let xt=mt.groups;for(let Dt=0,Ut=xt.length;Dt<Ut;Dt++){let It=xt[Dt],qt=St[It.materialIndex];qt&&qt.visible&&m.push(v,mt,qt,B,Rt.z,It)}}else St.visible&&m.push(v,mt,St,B,Rt.z,null)}}let rt=v.children;for(let mt=0,St=rt.length;mt<St;mt++)mo(rt[mt],U,B,z)}function sc(v,U,B,z){let N=v.opaque,rt=v.transmissive,mt=v.transparent;p.setupLightsView(B),Zt===!0&&ot.setGlobalState(y.clippingPlanes,B),z&&Z.viewport(R.copy(z)),N.length>0&&dr(N,U,B),rt.length>0&&dr(rt,U,B),mt.length>0&&dr(mt,U,B),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function rc(v,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new pn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?ss:rn,minFilter:xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let rt=p.state.transmissionRenderTarget[z.id],mt=z.viewport||R;rt.setSize(mt.z*y.transmissionResolutionScale,mt.w*y.transmissionResolutionScale);let St=y.getRenderTarget(),xt=y.getActiveCubeFace(),Dt=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(W),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),Xt&&Tt.render(B);let Ut=y.toneMapping;y.toneMapping=Un;let It=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),Zt===!0&&ot.setGlobalState(y.clippingPlanes,z),dr(v,B,z),ct.updateMultisampleRenderTarget(rt),ct.updateRenderTargetMipmap(rt),$.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ee=0,fe=U.length;ee<fe;ee++){let re=U[ee],ne=re.object,Pt=re.geometry,oe=re.material,$t=re.group;if(oe.side===_n&&ne.layers.test(z.layers)){let Be=oe.side;oe.side=De,oe.needsUpdate=!0,ac(ne,B,z,Pt,oe,$t),oe.side=Be,oe.needsUpdate=!0,qt=!0}}qt===!0&&(ct.updateMultisampleRenderTarget(rt),ct.updateRenderTargetMipmap(rt))}y.setRenderTarget(St,xt,Dt),y.setClearColor(W,q),It!==void 0&&(z.viewport=It),y.toneMapping=Ut}function dr(v,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=v.length;N<rt;N++){let mt=v[N],St=mt.object,xt=mt.geometry,Dt=mt.group,Ut=mt.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),St.layers.test(B.layers)&&ac(St,U,B,xt,Ut,Dt)}}function ac(v,U,B,z,N,rt){v.onBeforeRender(y,U,B,z,N,rt),v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(y,U,B,z,v,rt),N.transparent===!0&&N.side===_n&&N.forceSinglePass===!1?(N.side=De,N.needsUpdate=!0,y.renderBufferDirect(B,U,z,N,v,rt),N.side=Cn,N.needsUpdate=!0,y.renderBufferDirect(B,U,z,N,v,rt),N.side=_n):y.renderBufferDirect(B,U,z,N,v,rt),v.onAfterRender(y,U,B,z,N,rt)}function fr(v,U,B){U.isScene!==!0&&(U=bt);let z=nt.get(v),N=p.state.lights,rt=p.state.shadowsArray,mt=N.state.version,St=V.getParameters(v,N.state,rt,U,B),xt=V.getProgramCacheKey(St),Dt=z.programs;z.environment=v.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(v.isMeshStandardMaterial?Ft:Ot).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,Dt===void 0&&(v.addEventListener("dispose",K),Dt=new Map,z.programs=Dt);let Ut=Dt.get(xt);if(Ut!==void 0){if(z.currentProgram===Ut&&z.lightsStateVersion===mt)return lc(v,St),Ut}else St.uniforms=V.getUniforms(v),v.onBeforeCompile(St,y),Ut=V.acquireProgram(St,xt),Dt.set(xt,Ut),z.uniforms=St.uniforms;let It=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(It.clippingPlanes=ot.uniform),lc(v,St),z.needsLights=Bu(v),z.lightsStateVersion=mt,z.needsLights&&(It.ambientLightColor.value=N.state.ambient,It.lightProbe.value=N.state.probe,It.directionalLights.value=N.state.directional,It.directionalLightShadows.value=N.state.directionalShadow,It.spotLights.value=N.state.spot,It.spotLightShadows.value=N.state.spotShadow,It.rectAreaLights.value=N.state.rectArea,It.ltc_1.value=N.state.rectAreaLTC1,It.ltc_2.value=N.state.rectAreaLTC2,It.pointLights.value=N.state.point,It.pointLightShadows.value=N.state.pointShadow,It.hemisphereLights.value=N.state.hemi,It.directionalShadowMap.value=N.state.directionalShadowMap,It.directionalShadowMatrix.value=N.state.directionalShadowMatrix,It.spotShadowMap.value=N.state.spotShadowMap,It.spotLightMatrix.value=N.state.spotLightMatrix,It.spotLightMap.value=N.state.spotLightMap,It.pointShadowMap.value=N.state.pointShadowMap,It.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ut,z.uniformsList=null,Ut}function oc(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=cs.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function lc(v,U){let B=nt.get(v);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Fu(v,U,B,z,N){U.isScene!==!0&&(U=bt),ct.resetTextureUnits();let rt=U.fog,mt=z.isMeshStandardMaterial?U.environment:null,St=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:di,xt=(z.isMeshStandardMaterial?Ft:Ot).get(z.envMap||mt),Dt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ut=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),It=!!B.morphAttributes.position,qt=!!B.morphAttributes.normal,ee=!!B.morphAttributes.color,fe=Un;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(fe=y.toneMapping);let re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ne=re!==void 0?re.length:0,Pt=nt.get(z),oe=p.state.lights;if(Zt===!0&&(Y===!0||v!==M)){let Ie=v===M&&z.id===S;ot.setState(z,v,Ie)}let $t=!1;z.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==oe.state.version||Pt.outputColorSpace!==St||N.isBatchedMesh&&Pt.batching===!1||!N.isBatchedMesh&&Pt.batching===!0||N.isBatchedMesh&&Pt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Pt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Pt.instancing===!1||!N.isInstancedMesh&&Pt.instancing===!0||N.isSkinnedMesh&&Pt.skinning===!1||!N.isSkinnedMesh&&Pt.skinning===!0||N.isInstancedMesh&&Pt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Pt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Pt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Pt.instancingMorph===!1&&N.morphTexture!==null||Pt.envMap!==xt||z.fog===!0&&Pt.fog!==rt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ot.numPlanes||Pt.numIntersection!==ot.numIntersection)||Pt.vertexAlphas!==Dt||Pt.vertexTangents!==Ut||Pt.morphTargets!==It||Pt.morphNormals!==qt||Pt.morphColors!==ee||Pt.toneMapping!==fe||Pt.morphTargetsCount!==ne)&&($t=!0):($t=!0,Pt.__version=z.version);let Be=Pt.currentProgram;$t===!0&&(Be=fr(z,U,N));let wi=!1,ze=!1,ps=!1,le=Be.getUniforms(),qe=Pt.uniforms;if(Z.useProgram(Be.program)&&(wi=!0,ze=!0,ps=!0),z.id!==S&&(S=z.id,ze=!0),wi||M!==v){Z.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),le.setValue(w,"projectionMatrix",v.projectionMatrix),le.setValue(w,"viewMatrix",v.matrixWorldInverse);let Le=le.map.cameraPosition;Le!==void 0&&Le.setValue(w,vt.setFromMatrixPosition(v.matrixWorld)),J.logarithmicDepthBuffer&&le.setValue(w,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(w,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,ze=!0,ps=!0)}if(N.isSkinnedMesh){le.setOptional(w,N,"bindMatrix"),le.setOptional(w,N,"bindMatrixInverse");let Ie=N.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),le.setValue(w,"boneTexture",Ie.boneTexture,ct))}N.isBatchedMesh&&(le.setOptional(w,N,"batchingTexture"),le.setValue(w,"batchingTexture",N._matricesTexture,ct),le.setOptional(w,N,"batchingIdTexture"),le.setValue(w,"batchingIdTexture",N._indirectTexture,ct),le.setOptional(w,N,"batchingColorTexture"),N._colorsTexture!==null&&le.setValue(w,"batchingColorTexture",N._colorsTexture,ct));let Ye=B.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&it.update(N,B,Be),(ze||Pt.receiveShadow!==N.receiveShadow)&&(Pt.receiveShadow=N.receiveShadow,le.setValue(w,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(qe.envMap.value=xt,qe.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(qe.envMapIntensity.value=U.environmentIntensity),ze&&(le.setValue(w,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&Ou(qe,ps),rt&&z.fog===!0&&Q.refreshFogUniforms(qe,rt),Q.refreshMaterialUniforms(qe,z,H,et,p.state.transmissionRenderTarget[v.id]),cs.upload(w,oc(Pt),qe,ct)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(cs.upload(w,oc(Pt),qe,ct),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(w,"center",N.center),le.setValue(w,"modelViewMatrix",N.modelViewMatrix),le.setValue(w,"normalMatrix",N.normalMatrix),le.setValue(w,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ie=z.uniformsGroups;for(let Le=0,go=Ie.length;Le<go;Le++){let ri=Ie[Le];Vt.update(ri,Be),Vt.bind(ri,Be)}}return Be}function Ou(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function Bu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(v,U,B){let z=nt.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),nt.get(v.texture).__webglTexture=U,nt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let B=nt.get(v);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let zu=w.createFramebuffer();this.setRenderTarget=function(v,U=0,B=0){L=v,A=U,I=B;let z=!0,N=null,rt=!1,mt=!1;if(v){let xt=nt.get(v);if(xt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(w.FRAMEBUFFER,null),z=!1;else if(xt.__webglFramebuffer===void 0)ct.setupRenderTarget(v);else if(xt.__hasExternalTextures)ct.rebindTextures(v,nt.get(v.texture).__webglTexture,nt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let It=v.depthTexture;if(xt.__boundDepthTexture!==It){if(It!==null&&nt.has(It)&&(v.width!==It.image.width||v.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(v)}}let Dt=v.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(mt=!0);let Ut=nt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?N=Ut[U][B]:N=Ut[U],rt=!0):v.samples>0&&ct.useMultisampledRTT(v)===!1?N=nt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[B]:N=Ut,R.copy(v.viewport),O.copy(v.scissor),k=v.scissorTest}else R.copy(yt).multiplyScalar(H).floor(),O.copy(zt).multiplyScalar(H).floor(),k=Yt;if(B!==0&&(N=zu),Z.bindFramebuffer(w.FRAMEBUFFER,N)&&z&&Z.drawBuffers(v,N),Z.viewport(R),Z.scissor(O),Z.setScissorTest(k),rt){let xt=nt.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,B)}else if(mt){let xt=U;for(let Dt=0;Dt<v.textures.length;Dt++){let Ut=nt.get(v.textures[Dt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Dt,Ut.__webglTexture,B,xt)}}else if(v!==null&&B!==0){let xt=nt.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,xt.__webglTexture,B)}S=-1},this.readRenderTargetPixels=function(v,U,B,z,N,rt,mt,St=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt){Z.bindFramebuffer(w.FRAMEBUFFER,xt);try{let Dt=v.textures[St],Ut=Dt.format,It=Dt.type;if(!J.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-z&&B>=0&&B<=v.height-N&&(v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+St),w.readPixels(U,B,z,N,Ct.convert(Ut),Ct.convert(It),rt))}finally{let Dt=L!==null?nt.get(L).__webglFramebuffer:null;Z.bindFramebuffer(w.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(v,U,B,z,N,rt,mt,St=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt)if(U>=0&&U<=v.width-z&&B>=0&&B<=v.height-N){Z.bindFramebuffer(w.FRAMEBUFFER,xt);let Dt=v.textures[St],Ut=Dt.format,It=Dt.type;if(!J.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,qt),w.bufferData(w.PIXEL_PACK_BUFFER,rt.byteLength,w.STREAM_READ),v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+St),w.readPixels(U,B,z,N,Ct.convert(Ut),Ct.convert(It),0);let ee=L!==null?nt.get(L).__webglFramebuffer:null;Z.bindFramebuffer(w.FRAMEBUFFER,ee);let fe=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Ch(w,fe,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,qt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,rt),w.deleteBuffer(qt),w.deleteSync(fe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,B=0){let z=Math.pow(2,-B),N=Math.floor(v.image.width*z),rt=Math.floor(v.image.height*z),mt=U!==null?U.x:0,St=U!==null?U.y:0;ct.setTexture2D(v,0),w.copyTexSubImage2D(w.TEXTURE_2D,B,0,0,mt,St,N,rt),Z.unbindTexture()};let ku=w.createFramebuffer(),Vu=w.createFramebuffer();this.copyTextureToTexture=function(v,U,B=null,z=null,N=0,rt=null){rt===null&&(N!==0?(qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=N,N=0):rt=0);let mt,St,xt,Dt,Ut,It,qt,ee,fe,re=v.isCompressedTexture?v.mipmaps[rt]:v.image;if(B!==null)mt=B.max.x-B.min.x,St=B.max.y-B.min.y,xt=B.isBox3?B.max.z-B.min.z:1,Dt=B.min.x,Ut=B.min.y,It=B.isBox3?B.min.z:0;else{let Ye=Math.pow(2,-N);mt=Math.floor(re.width*Ye),St=Math.floor(re.height*Ye),v.isDataArrayTexture?xt=re.depth:v.isData3DTexture?xt=Math.floor(re.depth*Ye):xt=1,Dt=0,Ut=0,It=0}z!==null?(qt=z.x,ee=z.y,fe=z.z):(qt=0,ee=0,fe=0);let ne=Ct.convert(U.format),Pt=Ct.convert(U.type),oe;U.isData3DTexture?(ct.setTexture3D(U,0),oe=w.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ct.setTexture2DArray(U,0),oe=w.TEXTURE_2D_ARRAY):(ct.setTexture2D(U,0),oe=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,U.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,U.unpackAlignment);let $t=w.getParameter(w.UNPACK_ROW_LENGTH),Be=w.getParameter(w.UNPACK_IMAGE_HEIGHT),wi=w.getParameter(w.UNPACK_SKIP_PIXELS),ze=w.getParameter(w.UNPACK_SKIP_ROWS),ps=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,re.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,re.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Dt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ut),w.pixelStorei(w.UNPACK_SKIP_IMAGES,It);let le=v.isDataArrayTexture||v.isData3DTexture,qe=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let Ye=nt.get(v),Ie=nt.get(U),Le=nt.get(Ye.__renderTarget),go=nt.get(Ie.__renderTarget);Z.bindFramebuffer(w.READ_FRAMEBUFFER,Le.__webglFramebuffer),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,go.__webglFramebuffer);for(let ri=0;ri<xt;ri++)le&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,nt.get(v).__webglTexture,N,It+ri),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,nt.get(U).__webglTexture,rt,fe+ri)),w.blitFramebuffer(Dt,Ut,mt,St,qt,ee,mt,St,w.DEPTH_BUFFER_BIT,w.NEAREST);Z.bindFramebuffer(w.READ_FRAMEBUFFER,null),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||nt.has(v)){let Ye=nt.get(v),Ie=nt.get(U);Z.bindFramebuffer(w.READ_FRAMEBUFFER,ku),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,Vu);for(let Le=0;Le<xt;Le++)le?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ye.__webglTexture,N,It+Le):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ye.__webglTexture,N),qe?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ie.__webglTexture,rt,fe+Le):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ie.__webglTexture,rt),N!==0?w.blitFramebuffer(Dt,Ut,mt,St,qt,ee,mt,St,w.COLOR_BUFFER_BIT,w.NEAREST):qe?w.copyTexSubImage3D(oe,rt,qt,ee,fe+Le,Dt,Ut,mt,St):w.copyTexSubImage2D(oe,rt,qt,ee,Dt,Ut,mt,St);Z.bindFramebuffer(w.READ_FRAMEBUFFER,null),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else qe?v.isDataTexture||v.isData3DTexture?w.texSubImage3D(oe,rt,qt,ee,fe,mt,St,xt,ne,Pt,re.data):U.isCompressedArrayTexture?w.compressedTexSubImage3D(oe,rt,qt,ee,fe,mt,St,xt,ne,re.data):w.texSubImage3D(oe,rt,qt,ee,fe,mt,St,xt,ne,Pt,re):v.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,rt,qt,ee,mt,St,ne,Pt,re.data):v.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,rt,qt,ee,re.width,re.height,ne,re.data):w.texSubImage2D(w.TEXTURE_2D,rt,qt,ee,mt,St,ne,Pt,re);w.pixelStorei(w.UNPACK_ROW_LENGTH,$t),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Be),w.pixelStorei(w.UNPACK_SKIP_PIXELS,wi),w.pixelStorei(w.UNPACK_SKIP_ROWS,ze),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ps),rt===0&&U.generateMipmaps&&w.generateMipmap(oe),Z.unbindTexture()},this.initRenderTarget=function(v){nt.get(v).__webglFramebuffer===void 0&&ct.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ct.setTextureCube(v,0):v.isData3DTexture?ct.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ct.setTexture2DArray(v,0):ct.setTexture2D(v,0),Z.unbindTexture()},this.resetState=function(){A=0,I=0,L=null,Z.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var lr=new D;function $e(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;lr.copy(t),lr[n]=0,lr.normalize();let l=.5*a/(a+o),h=1-lr.angleTo(i)/c;return Math.sign(lr[e])===1?h*l:o/(a+o)+l+l*(1-h)}var ti=class i extends Zn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new D,l=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new D,m=.5/a;for(let p=0,T=0;p<u.length;p+=3,T+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[T+0]=$e(x,l,"z","y",r,n),f[T+1]=1-$e(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[T+0]=1-$e(x,l,"z","y",r,n),f[T+1]=1-$e(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[T+0]=1-$e(x,l,"x","z",r,t),f[T+1]=$e(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[T+0]=1-$e(x,l,"x","z",r,t),f[T+1]=1-$e(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[T+0]=1-$e(x,l,"x","y",r,t),f[T+1]=1-$e(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[T+0]=$e(x,l,"x","y",r,t),f[T+1]=1-$e(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Gl(i,t=4){let e=new Jn(i);return e.colorSpace=Me,e.anisotropy=t,e}function us(i){return{line:(...s)=>{i.beginPath();for(let r=0;r<s.length;r+=2)i.lineTo(s[r],s[r+1]);i.stroke()},rect:(s,r,a,o,c=0,l=!1)=>{i.beginPath(),i.roundRect(s,r,a,o,c),l?i.fill():i.stroke()},circle:(s,r,a)=>{i.beginPath(),i.arc(s,r,a,0,Math.PI*2),i.stroke()}}}function t_(i,t){let{line:e,rect:n,circle:s}=us(i);if(t<=2){t===1&&i.scale(.8,.8),s(0,0,2.7);for(let r=0;r<8;r++)e(0,5,0,6.6),i.rotate(Math.PI/4)}else if(t===3)n(-6,-6,5,4,1),n(-6,.5,5,5.5,1),n(1.5,-6,5,12,1);else if(t===4)for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++)n(4.7*r-1.3,4.7*a-1.3,2.6,2.6,.65);else if(t<=6){e(-4,2,4,2);for(let r=-2;r<=2;r++)i.save(),i.translate(0,2),i.rotate(r*.53),e(0,-4,0,t===5?-4.6:-6.6),i.restore()}else if(t===7||t===9)t===7&&i.scale(-1,1),e(-6,-4,-1,0,-6,4,-6,-4),e(-.5,-4,4.5,0,-.5,4,-.5,-4),e(6,-4,6,4);else if(t===8)e(-5,-4,-.4,0,-5,4,-5,-4),e(2,-4,2,4),e(5,-4,5,4);else if(e(-6,-2,-4,-2,-1,-4.5,-1,4.5,-4,2,-6,2,-6,-2),t===10)e(2,-1.7,5.4,1.7),e(5.4,-1.7,2,1.7);else for(let r=4;r<=(t===12?8:4);r+=3.5)i.beginPath(),i.arc(-1,0,r,-.78,.78),i.stroke()}function hu(i,t){let{line:e}=us(i);i.rotate("\u2192\u2193\u2190\u2191".indexOf(t)*Math.PI/2),i.lineWidth=1.65,e(-7,0,7,0),e(1,-6,7,0,1,6)}function e_(i){let{line:t}=us(i);t(-3,-5.5,-3,5.5),t(3,-5.5,3,5.5),t(-5.5,-3,5.5,-3),t(-5.5,3,5.5,3);for(let e=0;e<4;e++)i.beginPath(),i.arc(5.5,-5.5,2.5,Math.PI,Math.PI/2),i.stroke(),i.rotate(Math.PI/2)}function n_(i){let{line:t}=us(i);t(-6,-4,-2,-4,2,4,6,4),t(2,-4,6,-4)}function i_(i,t){let{line:e,rect:n}=us(i);n(-5,-7,10,14,4.8),e(0,-7,0,-1),e(-5,-1,5,-1),n(t==="L"?-4.5:.6,-6,3.8,4.5,1.5,!0)}function Wl(i,t,e){let n=Ci(i,t),s=document.createElement("canvas");s.width=Math.ceil(256*i.width),s.height=256;let r=s.getContext("2d");if(r.fillStyle=i.accent?"#de470d":"#fff",n.kind==="emoji"){let d=r.createRadialGradient(128,106,16,128,106,139);d.addColorStop(0,"#d7c3ff"),d.addColorStop(.71,"#b484fa"),d.addColorStop(1,"#975bff"),r.fillStyle=d}r.fillRect(0,0,s.width,s.height),r.translate(s.width/2,128),r.scale(2.56,2.56),r.lineCap=r.lineJoin="round",r.textAlign="center",r.textBaseline="alphabetic";let a=d=>{r.fillStyle=r.strokeStyle=d},o=(d,f,g=21,x=460,m=0)=>{r.font=x+" "+g+"px Inter, Arial, sans-serif",r.fillText(d,m,f+g*.355)},c=(d,f=0,g=0,x=1,...m)=>{r.save(),r.translate(f,g),r.scale(x,x),r.lineWidth=1.15,d(r,...m),r.restore()},{line:l,rect:h}=us(r);if(a("#212125"),n.kind==="emoji"){r.save(),r.font='38px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif';let d=r.measureText(n.text),f=d.actualBoundingBoxAscent+d.actualBoundingBoxDescent,g=d.actualBoundingBoxLeft+d.actualBoundingBoxRight,x=38/Math.max(g,f,1);r.translate(0,-9),r.scale(x,x),r.fillText(n.text,(d.actualBoundingBoxLeft-d.actualBoundingBoxRight)/2,(d.actualBoundingBoxAscent-d.actualBoundingBoxDescent)/2),r.restore(),a("#361863"),i.arrow?c(hu,0,i.homing?15:19,.75,i.base):o(i.base,i.homing?15:19,12.5,720)}else if(n.kind==="pad"){let d=i.c>8;a(i.pad==="5"?"#085c42":d?"#823308":"#1f2629"),o(n.text,i.pad==="0"?-1:-6,32,640),i.pad!=="0"&&o(i.base,i.homing?13:16,13,620)}else if(n.kind==="mouse"||n.kind==="transport")i.arrow?(a("#fff9ec"),c(hu,0,i.homing?-4:0,1.62,i.base)):i.r===4?(c(i_,-10,-6,1.55,n.text),o(n.text,-6,22,650,11),o(i.base,16,15,600)):(o(i.base,-17,13,540),i.c===2?(o("Vision",0,15,700),o("Pro",16,15,700)):i.c===3?(o("iPhone",0,14.6,700),o("iPad",16,14.6,700)):o(n.text,7,n.text.length>=6?14.9:19.2,680));else if(i.r===0&&i.c>0&&i.c<13)o(i.base,-12,18.3,450),c(t_,0,13,1.21,i.c);else if(i.shift)o(i.cap,-13,21),o(i.shift,14,18.5);else if(i.fp)o("FP",-5,20,660),a("#e55118"),h(-9,12,18,3.5,1.75,!0);else if(i.base==="return")r.lineWidth=1.45,l(16,-15,16,-7,-16,-7),l(-10,-13,-16,-7,-10,-1);else if(i.cap==="cmd"){c(e_,0,-12,1.23);for(let d=0;d<4;d++)h(d%2*7.5-7,Math.floor(d/2)*7.5+6,6.15,6.15,0,!0)}else i.cap==="ctrl"?(o("ctrl",-12,18),r.lineWidth=1.45,l(-6,16,0,10,6,16)):i.cap==="alt"?(o("alt",-12,18),c(n_,0,13,1.27)):i.cap!==i.base?(o(i.cap,-11,21,510),a("#af3e09"),o(i.base,11.5,16.3,700)):!i.arrow&&i.base!=="Space"&&(i.accent&&a("#fff9ec"),o(i.base,-8,i.base.length>1?18.3:21.3,i.accent?600:460));return i.homing&&(r.save(),r.shadowColor="rgba(15,9,1,.75)",r.shadowBlur=4.2,r.shadowOffsetY=5,a(n.kind==="emoji"?"#8054ba":i.accent?"#a73006":"#bab8b5"),h(-14.4,22,28.8,5,2.4,!0),r.restore()),Gl(s,e)}var s_=Math.PI*2,r_=new D(0,1,0);function _e(i,t,e,n=0,s=0,r=0){let a=new Ne(t,e);return a.position.set(n,s,r),i.add(a),a}function an(i,t=.5,e=0,n={}){return new Zs({color:i,roughness:t,metalness:e,...n})}function a_(i,t,e,n){let s=[];for(let r=0;r<4;r++){let a=(r===0||r===3?1:-1)*(i/2-e),o=(r<2?1:-1)*(t/2-e);for(let c=0;c<=n;c++){let l=(r+c/n)*Math.PI/2;s.push([a+Math.cos(l)*e,o+Math.sin(l)*e])}}return s}function o_(i,t=8,e=1){let n=4*(t+1),s=[],r=[],a=[],o=[],c=[],l=i.map(([u,d,f,g])=>a_(u,d,f,t).map(([x,m])=>new D(x,g,m)));for(let u=0;u<i.length;u++){let d=i[u][4]??1,f=l[u];for(let g=0;g<n;g++){let x=f[g];s.push(x.x,x.y,x.z),a.push(.5+x.x/e,.5-x.z);let m=1-Math.max(0,Math.min(1,(x.z-.14)*3.2))*Math.max(0,1-Math.abs(x.y-.191)*10)*.73;r.push(d*m,d*m,d*m);let p=u*n+g,T=u*n+(g+1)%n,E=(Math.floor(g/(t+1))+g%(t+1)/t)*Math.PI/2,y=new D(-Math.sin(E),0,Math.cos(E)),C=l[Math.max(0,u-1)][g],A=l[Math.min(i.length-1,u+1)][g],L=new D().subVectors(x,C).normalize().add(new D().subVectors(A,x).normalize()).cross(y).normalize();c.push(...(u===i.length-1?r_:L).toArray()),u<i.length-1?o.push(p,p+n,T,T,p+n,T+n):o.push(p,i.length*n,T)}}s.push(0,i.at(-1)[3],0),c.push(0,1,0),r.push(1,1,1),a.push(.5,.5);let h=new Ue;for(let[u,d,f]of[["position",s,3],["normal",c,3],["color",r,3],["uv",a,2]])h.setAttribute(u,new ue(d,f));return h.setIndex(o),h}var l_=[[.908,.06,0,.18],[.932,.071,.036,.36],[.944,.076,.119,.46],[.942,.077,.148,.54],[.934,.077,.164,.65],[.919,.081,.176,.91],[.899,.088,.18,.95],[.861,.101,.181,.79],[.809,.138,.183,.53],[.777,.163,.19,.41],[.758,.177,.201,.52],[.746,.18,.218,.65],[.726,.186,.344,.85],[.719,.188,.359,.97],[.706,.187,.371,1],[.689,.185,.379,1],[.664,.181,.383,1],[.626,.177,.383,1],[.486,.152,.376,1],[.272,.109,.373,1]],Xl=new Map;function uu(i){if(!Xl.has(i)){let t=l_.map(([e,n,s,r])=>[e+i-1,e,n,s,r]);Xl.set(i,o_(t,8,i))}return Xl.get(i)}function du(i,t){let e=an(t,.39);return _e(i,new ti(.294,.047,.061,4,.023),e,0,.395,.244)}function ao(i,t,e,n,s,r){let a=-e;return i.moveTo(t-n/2+r,a-s/2),i.lineTo(t+n/2-r,a-s/2),i.absarc(t+n/2-r,a-s/2+r,r,-Math.PI/2,0),i.lineTo(t+n/2,a+s/2-r),i.absarc(t+n/2-r,a+s/2-r,r,0,Math.PI/2),i.lineTo(t-n/2+r,a+s/2),i.absarc(t-n/2+r,a+s/2-r,r,Math.PI/2,Math.PI),i.lineTo(t-n/2,a-s/2+r),i.absarc(t-n/2+r,a-s/2+r,r,Math.PI,1.5*Math.PI),i}function Yl(i,t,e){let n=new qs(i,{depth:t-e*2,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:5,curveSegments:12});return n.rotateX(-Math.PI/2),n.translate(0,e,0),n}function ds(i,t,e,n,s){return Yl(ao(new mn,0,0,i-2*s,t-2*s,e-s),n,s)}function c_(){let i=new $n;return i.moveTo(-7.93,-3.07),i.lineTo(7.93,-3.07),i.absarc(7.93,-2.93,.14,-Math.PI/2,0),i.lineTo(8.07,-2.06),i.absarc(7.93,-2.06,.14,0,Math.PI/2),i.lineTo(7.13,-1.92),i.absarc(7.13,-1.86,.06,-Math.PI/2,-Math.PI,!0),i.lineTo(7.07,2.93),i.absarc(6.93,2.93,.14,0,Math.PI/2),i.lineTo(-7.93,3.07),i.absarc(-7.93,2.93,.14,Math.PI/2,Math.PI),i.lineTo(-8.07,-2.93),i.absarc(-7.93,-2.93,.14,Math.PI,1.5*Math.PI),i}function Zl(i,t,e,n,s,r=90){let a=document.createElement("canvas");a.width=Math.ceil((i+n*2)*r),a.height=Math.ceil((t+n*2)*r);let o=a.getContext("2d");o.translate(a.width/2,a.height/2);for(let[h,u,d,f]of s)o.shadowColor="white",o.shadowBlur=h*r,o.shadowOffsetX=a.width,o.shadowOffsetY=0,o.globalAlpha=f,o.fillStyle="#fff",o.beginPath(),o.roundRect((u-i/2)*r-a.width,(d-t/2)*r,i*r,t*r,e*r),o.fill();let c=new Jn(a),l=new pi(i+n*2,t+n*2);return l.rotateX(-Math.PI/2),{map:c,geometry:l}}function Jl(i,t,e,n,s,r,a=1,o=!1){return _e(i,t.geometry,new Dn({map:t.map,transparent:!0,color:e,opacity:a,depthWrite:!1,blending:o?tr:Rn}),n,s,r)}var ql=new Map;function fu(i,t){return ql.has(t.width)||ql.set(t.width,Zl(t.width-.06,.94,.13,.25,[[.13,0,0,.95],[.26,0,0,.47]],96)),Jl(i,ql.get(t.width),16760163,t.x,.495,t.z,0,!0)}function h_(){let i=1057,t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=e.createImageData(512,512);for(let r=0;r<n.data.length;r+=4){i=Math.imul(i,1664525)+1013904223>>>0;let a=142+(i>>>24)*.389;n.data.set([a,a,a,255],r)}e.putImageData(n,0,0);let s=new Jn(t);return s.wrapS=s.wrapT=Gi,s.repeat.set(.23,.36),s}function pu(i){let t=an(9210763,.505,.72,{map:h_()}),e=an(1512983,.83,.3),n=an(6250077,.44,.55),s=new dn;i.add(s),_e(s,ds(16.36,6.36,.32,.195,.065),n,0,.05),_e(s,ds(16.42,6.43,.32,.045,.009),e,0,.222),_e(s,ds(16.33,6.32,.29,.238,.016),e,0,.241);let r=ao(new mn,0,0,16.428,6.428,.295);r.holes.push(c_()),r.holes.push(ao(new $n,7.6,.37,1.058,3.054,.332)),_e(s,Yl(r,.388,.036),t,0,.259),_e(s,new ti(.41,.165,.045,4,.02),e,-7.04,.459,-3.239),_e(s,new ti(.235,.125,.157,4,.019),an(16081180),-7.11,.47,-3.294),_e(s,new ti(.515,.19,.037,5,.018),e,-6.27,.456,-3.247),_e(s,new ti(.336,.034,.046,3,.015),n,-6.27,.456,-3.251);for(let o of[-7.4,7.4])for(let c of[-2.7,2.7])_e(s,ds(1.05,.51,.22,.07,.023),e,o,.003,c);let a=Zl(16.23,6.25,.33,3,[[.115,.003,.085,.68],[.28,.025,.19,.58],[.62,.058,.39,.45],[1.16,.108,.62,.34],[1.94,.18,.63,.1]]);return Jl(i,a,2301465,0,-.002,0,.96),s}function u_(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=t.createImageData(512,512);for(let n=0;n<512*512;n++){let s=n%512-256,r=(n>>9)-256,a=Math.atan2(r,s),o=Math.hypot(s,r),l=15+(Math.pow(Math.abs(Math.cos(a*3+.3)),8)*14+Math.pow(Math.abs(Math.cos(a-1.6)),9)*15)+Math.cos(o*2.9)*5+Math.sin(o*.37)*2;e.data.set([l,l*.99,l*.98,255],4*n)}return t.putImageData(e,0,0),Gl(i)}function mu(i,t){let n=-2.565+t*.77;Jl(i,Zl(.59,.59,.292,.54,[[.115,0,.032,.88],[.31,.04,.14,.8]],160),1118223,7.6,.65,n);let s=an(13224134,.255,.79,{flatShading:!0}),r=an(1644569,.37,.53);_e(i,new Qi(.272,.278,.055,64),r,7.6,.667,n);let a=new dn;a.position.set(7.6,.687,n),i.add(a);let o=new mn;for(let l=0;l<=64;l++){let h=l/64*s_,u=l%2?.285:.319;l===0?o.moveTo(u,0):o.lineTo(u*Math.cos(h),u*Math.sin(h))}_e(a,Yl(o,.263,.004),s),_e(a,new Qi(.29,.29,.025,96),r,0,.265);let c=new Bs(.286,96);return c.rotateX(-Math.PI/2),_e(a,c,new Dn({map:u_()}),0,.279),a}function gu(i){let n=_e(i,ds(.992,2.987,.304,.194,.024),an(1052688,.19,.28),7.6,.478,.37);_e(i,ds(.964,2.943,.291,.03,.013),an(526344,.17,.1),7.6,.654,.37);let s=ao(new mn,0,0,.913,2.83,.255),r=new Ys(s,16),a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++)o.setXY(l,a.getX(l)/.913+.5,a.getY(l)/2.83+.5);return r.rotateX(-Math.PI/2),{lcd:_e(i,r,new Dn,7.6,.685,.37),bezel:n}}var oo=Math.PI/180,_u=new Ht(14211288),d_=new Ht(11184551),xu=new Ht(0),f_=new Ht(15354642),p_=matchMedia("(prefers-reduced-motion: reduce)");function m_(i){let n=new Float32Array(131072);for(let o=0;o<128;o++)for(let c=0;c<256;c++){let l=((c+.5)/256-.5)*Math.PI*2,h=((o+.5)/128-.5)*Math.PI,u=Math.cos(l)*Math.cos(h),d=Math.sin(h),f=Math.sin(l)*Math.cos(h),g=.12+.09*d;d>.4&&f<-.35&&u<.3&&(g+=1.75),u>.76&&d>.1&&Math.abs(f)<.42&&(g+=2.9),u<-.76&&d>.12&&Math.abs(f)<.18&&(g+=3.8),d>.2&&d<.31&&f>.5&&(g+=1.55),n.set([g*1.012,g,g*.99,1],(o*256+c)*4)}let s=new Ns(n,256,128,Fe,Je);s.mapping=ns,s.needsUpdate=!0,i.environment=s,i.environmentIntensity=.48,i.add(new Ks(16776958,15263203,.59));let r=new es(16776698,1.94);r.position.set(-3.2,8,-6.3),i.add(r);let a=new es(15988479,.34);a.position.set(6,4,-3),i.add(a)}function g_(i){i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`
      vec4 printColor=texture2D(map, vMapUv, -0.75);
      diffuseColor*=printColor;
    `).replace("#include <emissivemap_fragment>",`
      totalEmissiveRadiance*=printColor.rgb*vColor.rgb;
    `).replace("#include <colorspace_fragment>",`
      #include <colorspace_fragment>
      float stipple=fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      gl_FragColor.rgb+=.019*(stipple-.5);
    `)}var lo=class{scene=new Us;camera=new we;ray=new js;pointer=new ht;items=[];pickable=[];layer="base";screenMaps={};knobs=[];invalidate=()=>{this.pending||(this.pending=requestAnimationFrame(this.frame))};constructor(t,e){this.canvas=t,this.onFrame=e,this.renderer=new so({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),m_(this.scene),this.shell=pu(this.scene),this.shell.children.forEach(s=>{s.material.transparent||this.pickable.push(s)});for(let s of Ai){let r={base:Wl(s,"base",this.anisotropy)},a=an(_u,.55,0,{map:r.base,vertexColors:!0,emissiveIntensity:0});a.onBeforeCompile=g_;let o=_e(this.scene,uu(s.width),a,s.x,.517,s.z),c={type:"key",k:s,mesh:o,maps:r,mat:a,light:fu(this.scene,s),mapped:Ci(s,"base"),color:a.color.clone(),emission:xu.clone(),raise:0};o.userData.item=c,this.pickable.push(o),s.homing&&(c.bump=du(o,s.accent?16738334:16382194)),c.light.visible=!1,this.items.push(c)}for(let s=0;s<2;s++){let r=mu(this.scene,s),a={type:"dial",i:s,mesh:r,angle:0};r.children.forEach(o=>{o.userData.item=a,this.pickable.push(o)}),this.knobs.push(a)}this.screen=gu(this.scene);let n={type:"screen",mesh:this.screen.lcd};for(let s of Object.values(this.screen))s.userData.item=n,this.pickable.push(s);this.view={...this.home()},this.goal={...this.view},this.resize(),this.setLayer("base")}home(){let t=this.canvas.clientWidth<700&&this.canvas.clientHeight>this.canvas.clientWidth*1.35;return{yaw:t?-39*oo:0,tilt:(t?24:21)*oo,zoom:1,panX:0,panY:0}}reset(t=!1){this.view.yaw=Math.atan2(Math.sin(this.view.yaw),Math.cos(this.view.yaw)),this.goal=this.home(),t&&(this.goal.tilt=0,this.goal.yaw=0),this.invalidate()}resize(){if(this.width&&this.height){let t=this.width<700&&this.height>this.width*1.35,e=this.canvas.clientWidth<700&&this.canvas.clientHeight>this.canvas.clientWidth*1.35;t!==e&&this.goal.zoom===1&&this.goal.tilt>0&&(this.goal=this.home())}this.width=this.canvas.clientWidth,this.height=this.canvas.clientHeight,!(!this.width||!this.height)&&(this.renderer.setPixelRatio(Math.min(2.5,Math.max(2,window.devicePixelRatio),Math.sqrt(74e5/(this.width*this.height)))),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.invalidate())}updateCamera(){let{yaw:t,tilt:e,zoom:n,panX:s,panY:r}=this.view,a=this.width<650,o=this.height<=660&&this.width>this.height,c=48/Math.max(.02,Math.min(1,e/(21*oo))),l=this.camera;l.rotation.set(e-Math.PI/2,t,0,"YXZ");let h=l.quaternion.clone().invert(),u=new D,d=0,f=0;for(let y of[-8.23,8.23])for(let C of[-.54,.4])for(let A of[-3.23,3.23]){u.set(y,C,A).applyQuaternion(h);let I=c/(c-u.z);d=Math.max(d,Math.abs(u.x)*I),f=Math.max(f,Math.abs(u.y)*I)}let g=this.width,x=this.height,m=o?Math.min(x*.195,77):Math.min(x*.225,142+x*.018),p=g*(a?.946:.848),T=x-2*m,E=Math.min(p/16.96,g*(a?.936:.918)/(2*d),T/Math.max(6.56,2*f));l.fov=2*Math.atan(this.height/(2*c*E*n))/oo,l.near=c-16,l.far=c+16,l.updateProjectionMatrix(),l.position.set(-s*this.width/(E*n),(r*this.height+(o||a?0:-this.height*.004))/(E*n),c).applyQuaternion(l.quaternion),l.position.y+=.56,l.updateMatrixWorld(),this.scale=E*n}pick(t,e){return this.pointer.set(t/this.width*2-1,1-e/this.height*2),this.ray.setFromCamera(this.pointer,this.camera),this.ray.intersectObjects(this.pickable,!1)[0]?.object.userData.item||null}project(t){let e=t.mesh.position.clone();return t.type==="key"&&(e.y+=.38),t.type==="dial"&&(e.y+=.29),e.project(this.camera),{x:(1+e.x)*this.width/2,y:(1-e.y)*this.height/2}}setImage(t,e){let n=new Se(e);n.colorSpace=Me,n.magFilter=Ae,n.minFilter=xn,n.anisotropy=this.anisotropy,n.needsUpdate=!0,this.screenMaps[t]?.dispose(),this.screenMaps[t]=n,t===this.layer&&this.showDisplay()}liveDisplay(t){t?this.screenMaps.live?this.screenMaps.live.needsUpdate=!0:this.setImage("live",t):(this.screenMaps.live?.dispose(),delete this.screenMaps.live)}showDisplay(){let t=this.screen.lcd.material;t.map=this.screenMaps.live||this.screenMaps[this.layer]||null,t.color.setHex(t.map?16777215:526344),t.needsUpdate=!0,this.invalidate()}setLayer(t,e){this.layer=t;let n=performance.now();for(let s of this.items){let{k:r,maps:a}=s,o=Ci(r,t),c=s.mapped.kind!==o.kind;s.mapped=o;let l=e?e.includes(r.r*14+r.c):o.lit;if(c){let h=o.kind==="base"?"base":t;a[h]||=Wl(r,t,this.anisotropy),s.swap=a[h],s.start=n+(r.r*12+r.c*8),s.from=s.mesh.position.y-.517}if(s.raise=l?.132:0,s.color.copy(t==="base"||l?_u:d_),r.accent&&(t==="base"||l)&&s.color.set(16777215),s.emission.copy(xu),l&&t==="emoji")s.color.set(15526642),s.emission.set(14337791),s.light.material.color.set(11232255);else if(l){let h=r.pad&&r.c>8&&t==="num",u=r.pad==="5"&&t==="num";s.color.set(u?10680782:h?16760916:r.arrow?16774896:15132131),s.emission.set(u?5621653:h?15706681:r.arrow?16768710:16775402),s.light.material.color.set(u?6160325:h?16751138:16763506)}}this.showDisplay()}press(t){t?.type==="key"&&(t.pressUntil=performance.now()+128),this.invalidate()}frame=t=>{this.pending=0;let e=Math.max(.001,Math.min(.064,(t-(this.lastTime||t-17))*.001));this.lastTime=t;let n=p_.matches,s=n?1:1-Math.exp(-e*17),r=!1;for(let a of Object.keys(this.view)){let o=this.goal[a]-this.view[a];!n&&Math.abs(o)>8e-5?(this.view[a]+=o*s,r=!0):this.view[a]=this.goal[a]}for(let{mesh:a,angle:o}of this.knobs)!n&&Math.abs(a.rotation.y-o)>5e-4?(a.rotation.y+=(o-a.rotation.y)*s,r=!0):a.rotation.y=o;for(let a of this.items){let{k:o,mesh:c,mat:l,light:h}=a,u=a.raise;if(a.start!==void 0){let E=n?1:Math.max(0,(t-a.start)/380),y=-.074;if(E>=.24&&a.swap&&(l.map=a.swap,a.swap=null),E<.24)u=yl.lerp(a.from,y,1-Math.cos(E/.24*Math.PI/2));else if(E<1){let C=(E-.24)/.76;u=a.raise+(y-a.raise)*Math.cos(C*Math.PI*1.65)*(1-C)**1.85}E<1?r=!0:a.start=void 0}let d=this.down===a||t<a.pressUntil;t<a.pressUntil&&(r=!0);let f=o.fp===this.layer,g=this.over===a&&!d,m=.517+(d?-.09:f?-.051:u+(g?.045:0));!n&&Math.abs(m-c.position.y)>6e-4?(c.position.y+=(m-c.position.y)*(1-Math.exp(-e*35)),r=!0):c.position.y=m;let p=n?1:1-Math.exp(-e*18),T=a.mapped.lit?.185:0;Math.abs(l.emissiveIntensity-T)>.001&&(r=!0),l.emissiveIntensity+=(T-l.emissiveIntensity)*p,l.emissive.copy(a.emission),Math.abs(l.color.r-a.color.r)+Math.abs(l.color.g-a.color.g)+Math.abs(l.color.b-a.color.b)>.002&&(r=!0),l.color.lerp(a.color,p),a.bump&&a.bump.material.color.copy(l.color).multiplyScalar(1.11),o.base==="\u2191"&&this.layer!=="emoji"&&a.bump.material.color.multiply(f_),h.material.opacity=l.emissiveIntensity*4.82,h.visible=h.material.opacity>.005}this.updateCamera(),this.renderer.render(this.scene,this.camera),this.onFrame?.(),r&&this.invalidate()}};var co=cc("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AQD6//L/9P/z/+f/6v/1/w0AAgAlAB8ABwAfAPL/AgAOAAYAHQAbACcAOQA/AEAAJAAXABEAEQAQAA0AEgAcACkAJQAuACYAHgApAC8APAAmACQAOgBGAEUANgA9AEIAJgAmACIAIwA4ACsANQA9AEAAOgA3ADsAKQA0ADkANwAsADsAOwA9AEUAQABHAEYAQAAqACoAKwAzAC8ALgA9AEUANgA7ACEAKQAnADIAKwAwACwAHwAjAC0AMwAsACsAJwAeACEAHgAVABcAFAAVABwAHAAaABgAFgAVABUADAAIAAUABgANAA4AEgARAA8ACAAJAAkABwAIAAgACAAIAAoADQALAAcAAwACAAMAAgAAAAAA/v///wIAAgABAAAAAAD+//3/+v/6//r//P/7//7//f////7//f/6//v/+f/5//r/+f/6//z//P/8//v/+//8//v//P/8//z//f/+/////v/9//3//f/+//7//v/9//7//////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQABAPf/LAAJAAcAtP/I/1YA+v/i/8L/wgCz/2T/BgE1AHMAQAFKAIwAmwCbAH7/WQAfAKn/zgClAWEBNwDYAJsA4QDm/sv/9gB8AJ0BTgFhALEBAgHY/24AlwAa/9f/2gJmAQ0CvAK4Au4Kzwk17pThWthY6QoMvzxbT9NIvSUM97jMdr7qvjm8JdrK+XgagzuHSks9ICA7++jl/eHc5+LonOWF1mHZJO+iDEMl/DSaMP8bIwUo/XP31u1B67PgCuAc7JcF2xmDHKQX2xMqDq8INAQV/0/5eOhE3Q3Ydt8j9q4M9xqFHZAc/BcPE2UIUP7x+PD5e/kv+PzzuPUr9jz2S/s3AZMBugUoBa0FAAmyDbkNSgYs+/fy5epg7fTzSPt4A0kLTA3ADH4KNwO5+sr6yvhI9+H5wPtf/G3/6//a/sP/WASQB7cF5wES+332TfWW92b77fzr/lQDMQaCBY4CUf0d+BD1b/cF+3f8Ff9X/9v8AP31/U//Gf64/ecBSwZBCLkIAAV1/4X5PvXS8wD0mPba+nABXgIgA00D0QIZBU0FjQMfAPr7/fd59iL4Of2OAdEEoAWjBPcDbwJiAHr+cf8vAKkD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");var Su=1728,bu=24e3,vu=Su/bu,x_=11,Eu="knob1.sound",Xe,$l,cr,on=!0;try{on=localStorage.getItem(Eu)!=="off"}catch{}function v_(){if(!Xe){Xe=new AudioContext({latencyHint:"interactive"}),cr=Xe.createGain(),cr.connect(Xe.destination),$l=Xe.createBuffer(1,Su*x_*2,bu);let i=$l.getChannelData(0),t=new DataView(co.buffer,co.byteOffset,co.byteLength);for(let e=0;e<i.length;e++)i[e]=t.getInt16(44+2*e,!0)/32768}Xe.state!=="running"&&Xe.resume().catch(()=>{})}function yu(i,t){if(!on)return;let e=Xe.createBufferSource();e.buffer=$l,e.playbackRate.value=i.speed,e.connect(cr),e.start(Math.max(Xe.currentTime,i.start+t*.035),(i.slot*2+t)*vu,vu)}var Mu=-1;function ho(i){if(!(!on||!i||!window.AudioContext))try{v_();let t=i.width>=1.75,e=t?8:0,n=t?3:8,s=e+Math.floor(Math.random()*n);s===Mu&&(s=e+(s+1-e)%n),Mu=s;let r={slot:s,start:Xe.currentTime,speed:.982+Math.random()*.036};return yu(r,0),()=>{on&&Xe.state==="suspended"&&Xe.resume().catch(()=>{}),yu(r,1)}}catch{return}}function Tu(i){function t(){i.setAttribute("aria-pressed",String(on)),i.title=on?"Mute key sounds":"Enable key sounds",i.disabled=!window.AudioContext}i.onclick=()=>{on=!on;try{localStorage.setItem(Eu,on?"on":"off")}catch{}cr&&cr.gain.setTargetAtTime(on?1:0,Xe.currentTime,.003),t(),on&&ho({width:1})?.()},t()}var te=i=>document.querySelector(i),fo=i=>[...document.querySelectorAll(i)],Oe=te("#model"),yn=te("#guidebook"),ni=te("#tip"),ln=new pr,ei=te("#install-guide"),y_={base:(matchMedia("(pointer:coarse)").matches?"Tap":"Click")+" either <kbd>FP</kbd> key \xB7 Double-tap <kbd>B</kbd> for Emoji",emoji:"Tap a violet key to repeat \xB7 Any other key exits",num:"Left <kbd>FP</kbd> \xB7 Right bump is 5 \xB7 Space is 0",mouse:"Right <kbd>FP</kbd> \xB7 <kbd>;</kbd> <kbd>Q</kbd> click \xB7 Arrows move"},Au=i=>window.framesEmbedded?.[i]||"./display-assets/"+i+".png",ii=(i,t,e)=>Math.min(e,Math.max(t,i)),be,Nt,po,Cu,Ru,Ql=!1,uo=45,me=null,Fn=new Map;function ur(){let i=ln.current;Oe.dataset.layer=i,Nt.setLayer(i,be?.lights),fo("#guide-tabs button,.layers button").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.layer===i))}),fo("[data-page]").forEach(e=>e.hidden=e.dataset.page!==i);let t=te("#preview");t.src=be?.ready?be.lcd.toDataURL():Au(i),te("#caption").textContent=be?.ready?"Live LCD":"Display preview",t.alt=_o[i]+" display preview",te("#hint").innerHTML=y_[i],cn()}function M_(i,t){Nt.liveDisplay(t),i&&ln.select(i),ur()}function Ti(i){if(be?.worker)return be.send("select",{target:i});i!==ln.current&&(ln.select(i),ur())}function cn(){clearTimeout(Cu),clearTimeout(Ru),po=null,ni.hidden=!0}function S_(){let{zoom:i,panX:t,panY:e}=Nt.view,n=i>1.085||Math.abs(t)>.06||Math.abs(e)>.035;document.querySelector("main").classList.toggle("inspecting",n),Iu()}function Iu(){if(!po)return;let{x:i,y:t}=Nt.project(po),e=ni.offsetWidth,n=ni.offsetHeight,s=Math.min(Nt.scale*.61,100);ni.style.left=ii(i-e/2,10,Nt.width-e-10)+"px";let r=t-n-s<12?t+s:t-n-s;ni.style.top=ii(r,8,Nt.height-n-8)+"px"}function ec(i,t,e=!1){if(cn(),!i||yn.open)return;po=i;let[n,s]=i.type==="key"?dc(i.k,ln.current):i.type==="screen"?["Layer display","Click to enlarge"]:[i.i===0?"Volume":"Undo / Redo",t||"Drag left or right to preview"];ni.querySelector("strong").textContent=n,ni.querySelector("span").textContent=s,ni.hidden=!1,Iu(),e&&(Ru=setTimeout(cn,2200))}function fs(i){Nt.over!==i&&(cn(),Nt.over=i,Oe.style.cursor=i?.type==="dial"?"ew-resize":i?"pointer":"grab",i&&(Cu=setTimeout(()=>ec(i),280)),Nt.invalidate())}function Pu(i,t){be.send("turn",{index:i.i,ticks:t}),i.angle-=t*Math.PI/12,i.i===0&&(uo=ii(uo+t*5,0,100)),ec(i,i.i===0?"Preview \xB7 "+uo+"%":t>0?"Redo \xB7 \u2318\u21E7Z":"Undo \xB7 \u2318Z",!0),Nt.invalidate()}function jl(i=!1){yn.classList.toggle("preview-first",i===!0),fs(null),cn(),yn.showModal(),yn.scrollTop=0}function Du(i){Ql=i,te("#top span").textContent=i?"3D view":"Top view",te("#top").setAttribute("aria-label",te("#top span").textContent),te("#top").title="Switch to "+te("#top span").textContent+" (T)",te("#flat-icon").toggleAttribute("hidden",i),te("#cube-icon").toggleAttribute("hidden",!i)}function tc(i=!1){cn(),fs(null),Nt.reset(i),Du(i),Lu()}function Kl(){ln.lastB=null,Ti("base"),tc(),uo=45;for(let i of Nt.knobs)i.angle=0}function Lu(){te("#out").disabled=Nt.goal.zoom<=.6,te("#in").disabled=Nt.goal.zoom>=5}function Uu(){let i=Nt.goal,t=Math.max(.24,i.zoom*.46);i.panX=ii(i.panX,-t,t),i.panY=ii(i.panY,-t,t)}function Ei(i,t=Nt.width/2,e=Nt.height/2){cn(),fs(null);let n=Nt.goal,s=n.zoom;n.zoom=ii(n.zoom*i,.6,5),n.panX+=(t/Nt.width-.5-n.panX)*(1-n.zoom/s),n.panY+=(e/Nt.height-.5-n.panY)*(1-n.zoom/s),Uu(),Lu(),Nt.invalidate()}function hr(i,t){Du(!1),Nt.goal.yaw-=i,Nt.goal.tilt=ii(Nt.goal.tilt+t,0,1.48),Nt.invalidate()}function wu(i,t){Nt.goal.panX+=i/Nt.width,Nt.goal.panY+=t/Nt.height,Uu(),Nt.invalidate()}function Nu(){let[i,t]=Fn.values();return{x:(i.x+t.x)/2,y:(i.y+t.y)/2,d:Math.max(1,Math.hypot(i.x-t.x,i.y-t.y))}}function nc(){clearTimeout(me?.timer),me?.deviceHold&&(be.key(me.item.k,!1),me.deviceHold=!1),me?.held&&(Object.assign(ln,me.previous),me.held=!1,ur())}function b_(i){if(i.button!==0&&i.button!==2&&i.button!==1)return;Oe.setPointerCapture(i.pointerId);let t=i.clientX,e=i.clientY;if(Fn.set(i.pointerId,{x:t,y:e}),fs(null),cn(),Fn.size>1){me?.releaseSound?.(),nc(),me={mode:"pinch",last:Nu(),dragged:!0},Nt.down=null,Nt.invalidate();return}let n=Nt.pick(t,e),s=i.button!==0||i.shiftKey?"pan":n?.type==="dial"?"turn":"orbit";me={x:t,y:e,sx:t,sy:e,mode:s,item:n,ticks:0,down:i.timeStamp,previous:{...ln}},s==="orbit"&&(Nt.down=n,me.releaseSound=ho(n?.k)),be.worker&&s==="orbit"&&n?.k?me.timer=setTimeout(()=>{me.deviceHold=!0,be.key(n.k,!0)},215):s==="orbit"&&n?.k?.fp==="num"&&ln.current!=="emoji"&&(me.timer=setTimeout(()=>{me.held=!0,ln.current!=="num"&&Ti("num")},280)),Oe.style.cursor=s==="turn"?"ew-resize":"grabbing",Nt.invalidate()}function E_(i){let t=i.clientX,e=i.clientY;if(!Fn.has(i.pointerId)){!me&&i.pointerType!=="touch"&&fs(Nt.pick(t,e));return}Fn.set(i.pointerId,{x:t,y:e});let n=me;if(n){if(n.mode==="pinch"){if(Fn.size<2)return;let s=Nu();Ei(s.d/n.last.d,n.last.x,n.last.y),wu(s.x-n.last.x,s.y-n.last.y),n.last=s;return}if(!(!n.dragged&&Math.hypot(t-n.sx,e-n.sy)<(i.pointerType==="touch"?8:4))){if(nc(),n.dragged=!0,Nt.down=null,n.mode==="turn"){let s=Math.round((t-n.sx-(e-n.sy))/9);s!==n.ticks&&Pu(n.item,s-n.ticks),n.ticks=s}else n.mode==="pan"?wu(t-n.x,e-n.y):hr((t-n.x)*.006,(n.y-e)*.006);n.x=t,n.y=e}}}function T_(i){let t=me;if(Fn.delete(i.pointerId),!t||(t.releaseSound?.(),Fn.size&&t.mode==="pinch"))return;let e=t.held||t.deviceHold;nc(),Nt.down=null;let n=t.item;me=null,Oe.style.cursor="grab",i.type==="pointerup"&&!e&&!t.dragged&&t.mode!=="pan"&&n&&(n.type==="dial"?Pu(n,i.clientX<Nt.project(n).x?-1:1):n.type==="screen"?jl(!0):(Nt.press(n),be.worker?be.key(n.k):ln.pressKey(n.k,t.down,i.timeStamp)?ur():ec(n,null,!0))),Nt.invalidate()}function w_(){Tu(te("#sound")),te("#install").onclick=()=>{cn(),ei.showModal(),ei.scrollTop=0},te("#install-close").onclick=()=>ei.close(),ei.addEventListener("click",t=>{if(t.target!==ei)return;let e=ei.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&ei.close()}),location.hash==="#install"&&te("#install").click(),Oe.addEventListener("pointerdown",b_),Oe.addEventListener("pointermove",E_),Oe.addEventListener("pointerleave",()=>{me||(fs(null),cn())});for(let t of["pointerup","pointercancel","lostpointercapture"])Oe.addEventListener(t,e=>{Fn.has(e.pointerId)&&T_(e)});Oe.addEventListener("contextmenu",t=>t.preventDefault()),Oe.addEventListener("wheel",t=>{t.preventDefault(),Ei(Math.exp(-ii(t.deltaY*(t.deltaMode===1?.04:t.ctrlKey?.009:.0016),-.38,.38)),t.clientX,t.clientY)},{passive:!1}),te("#in").onclick=()=>Ei(1.25),te("#out").onclick=()=>Ei(1/1.25),te("#top").onclick=()=>tc(!Ql),te("#reset").onclick=Kl,fo("button[data-layer]").forEach(t=>t.onclick=()=>Ti(t.dataset.layer)),fo("[data-guide]").forEach(t=>t.onclick=jl),te("#close").onclick=()=>yn.close(),yn.addEventListener("click",t=>{if(t.target!==yn)return;let e=yn.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&yn.close()});let i=new Map;window.addEventListener("keyup",t=>{i.get(t.code)?.(),i.delete(t.code)}),window.addEventListener("blur",()=>{for(let t of i.values())t?.();i.clear()}),window.addEventListener("keydown",t=>{if(yn.open||ei.open||t.metaKey||t.altKey||t.ctrlKey||me)return;let e=t.key.toLowerCase(),n={1:()=>Ti("base"),2:()=>Ti("num"),3:()=>Ti("mouse"),4:()=>Ti("emoji"),r:Kl,escape:Kl,t:()=>tc(!Ql),"+":()=>Ei(1.25),"=":()=>Ei(1.25),"-":()=>Ei(.8),"?":jl,arrowleft:()=>hr(.13,0),arrowright:()=>hr(-.13,0),arrowup:()=>hr(0,-.1),arrowdown:()=>hr(0,.1)}[e];if(n)t.preventDefault(),cn(),n();else if(!t.repeat&&(t.target===Oe||t.target===document.body)){let s={" ":"Space",Backspace:"backspace",Enter:"return"}[t.key]||(t.key.length===1?t.key.toUpperCase():null),r=Nt.items.find(a=>a.k?.base===s);if(r){t.key===" "&&t.preventDefault(),Nt.press(r);let a=ho(r.k),o=be.worker;o&&be.key(r.k,!0),i.set(t.code,()=>{a?.(),o&&o===be.worker&&be.key(r.k,!1)})}}}),new ResizeObserver(()=>Nt.resize()).observe(Oe),matchMedia("(pointer:coarse)").matches&&(te("#zoom-hint").textContent="Pinch to zoom")}async function A_(){await document.fonts.load("500 21px Inter").catch(()=>{}),Nt=new lo(Oe,S_);for(let i of Object.keys(_o)){let t=new Image;t.onload=()=>Nt.setImage(i,t),t.src=Au(i)}for(let i of"AOEUHTNS\u2190\u2191\u2193\u2192"){let t=Ai.find(s=>s.base===i),e=document.createElement("span"),n=document.createElement("kbd");n.textContent=t.base,e.append(n,t.emoji[0]),e.title=t.emoji[1],te("#emoji-map").append(e)}ur(),w_(),be=new mr(M_),requestAnimationFrame(()=>te("#loading").hidden=!0)}A_().catch(i=>{console.error(i),te("#loading span").textContent="This model needs WebGL 2. Open it in a browser with hardware acceleration enabled."});})();

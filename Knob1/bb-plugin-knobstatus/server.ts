import type { BbPluginApi } from "@get-bb/plugin-sdk";
import { execFile } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
// Only the selected custom HID board. Close between writes so diagnostics
// and recovery can take the port. Never open the ESP loader or CrowPanel.
const writer = `
import sys, serial
from serial.tools import list_ports
serial_id=sys.argv[1]
ports=[p.device for p in list_ports.comports() if p.vid==0x303a and p.pid==2
       and p.manufacturer=='Local prototype' and p.product=='Knob USB development keyboard'
       and p.serial_number==serial_id and p.device.startswith('/dev/cu.usbmodem')]
if len(ports)!=1: print('offline');sys.exit()
with serial.Serial(ports[0],115200,timeout=.4,write_timeout=.4,exclusive=True) as s:
    s.write(b'?')
    if not s.readline().startswith(b'KnobUSB 0.2.'): print('firmware mismatch');sys.exit()
    s.write((sys.argv[2]+'\\n?').encode('ascii'))
    r=s.readline()
    print('ok' if b' feed='+sys.argv[2].split('|')[2].encode()+b'\\n' in r else 'no ack')
`;

export default async function knobStatus(bb: BbPluginApi) {
  const settings = bb.settings.define({
    serial: {type:"string",label:"Knob.1 USB serial number",default:""},
    thread: {type:"string",label:"Optional pinned thread ID",default:""},
  });
  let info="starting", last="", lastAt=0, busy=false, active=false;
  async function send(force=false) {
    if (!active || busy) return;
    busy=true;
    try {
      const {serial, thread} = await settings.get();
      if (!/^[0-9A-F]{12}$/.test(serial)) {info="no keyboard configured";return;}
      let selected: {id:string;read:number;status:string}|undefined;
      if (thread) {
        const t=await bb.sdk.threads.get({threadId:thread});
        selected={id:t.id,read:0,status:t.status};
      } else {
        for (let offset=0;;offset+=200) {
          const list=await bb.sdk.threads.list({archived:false,limit:200,offset});
          for (const t of list) {
            const read=t.lastReadAt ?? 0;
            if (read && (!selected || read>selected.read)) selected={id:t.id,read,status:t.status};
          }
          if (list.length<200) break;
        }
      }
      if (!selected) {info="no active thread";return;}
      const threadId=selected.id;
      const [opts,events]=await Promise.all([
        bb.sdk.threads.defaultExecutionOptions({threadId}),
        bb.sdk.threads.events.list({threadId,types:["thread/contextWindowUsage/updated"],order:"desc",limit:1})
      ]);
      const u=(events[0]?.data as {contextWindowUsage?:{usedTokens:number;modelContextWindow:number}})?.contextWindowUsage;
      const fill=u && u.modelContextWindow>0 && u.usedTokens>=0 ? Math.min(100,Math.round(u.usedTokens*100/u.modelContextWindow)) : -1;
      const model=opts?.model?.replace(/[^A-Za-z0-9_. -]/g,"-").slice(0,24)||"UNKNOWN";
      const state=selected.status.toUpperCase().replace(/[^A-Z]/g,"").slice(0,11)||"OPEN";
      const message=["@BB1",model,fill,state].join("|");
      if (!active || (!force && message===last && Date.now()-lastAt<9000)) return;
      const {stdout}=await run(join(homedir(),".local/share/uv/tools/esptool/bin/python"),["-c",writer,serial,message],{timeout:2500});
      info=stdout.trim()+" "+threadId+" "+message;
      if (stdout.trim()==="ok") {last=message;lastAt=Date.now();}
    } catch { info="status unavailable or port busy"; }
    finally {busy=false;}
  }
  let pending: ReturnType<typeof setTimeout>|undefined;
  const refresh=()=>{
    if (!active || pending) return;
    pending=setTimeout(()=>{pending=undefined;void send();},1500);
  };
  bb.onDispose(bb.sdk.subscribe({event:"thread:changed",callback:refresh}));
  settings.onChange(()=>{void send(true);});
  bb.background.service("lcd",{
    async start(signal) {
      active=true;
      void send(true);
      const timer=setInterval(()=>void send(true),10000);
      await new Promise<void>(resolve=>{
        const stop=()=>{active=false;clearInterval(timer);clearTimeout(pending);resolve();};
        if(signal.aborted) stop();
        else signal.addEventListener("abort",stop,{once:true});
      });
    }
  });
  bb.cli.register({name:"knobstatus",summary:"Show the keyboard display feed and last acknowledgement",
    async run(argv) {if(argv[0]==="push") await send(true);return {exitCode:0,stdout:info+"\n"};}
  });
}

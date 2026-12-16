import { keys } from './layout.js';

const $ = selector => document.querySelector(selector);
const hex = values => values.map(b => b.toString(16).padStart(2, '0')).join(' ');
const signed = n => n >= 128 ? n - 256 : n;
const letters = "AXJE.UIDCHTNMBRL'POYGK,QF;";
const names = { 40: 'Return', 41: 'Esc', 42: 'Backspace', 43: 'Tab', 44: 'Space', 45: '[', 46: ']',
  47: '/', 48: '=', 49: '\\', 51: 'S', 52: '-', 53: '`', 54: 'W', 55: 'V', 56: 'Z',
  57: 'Caps', 76: 'Del', 79: '→', 80: '←', 81: '↓', 82: '↑', 84: '/', 85: '*', 86: '-', 87: '+', 99: '.', 103: '=' };
function keyName(code) {
  if (code < 30) return letters[code - 4];
  if (code < 40) return (code - 29) % 10;
  if (code >= 58 && code <= 69) return 'F' + (code - 57);
  if (code >= 104 && code <= 115) return 'F' + (code - 91);
  return names[code] || 'Key ' + code;
}
// A host-side legend for the last nonzero USB report. No OS events are dispatched.
function describe([kind, mods, x, y, ...rest]) {
  if (kind === 4) return mods === 233 ? 'Volume up' : 'Volume down';
  if (kind === 2) return mods ? ['','Left click','Right click','Both buttons'][mods]
    : 'Pointer ' + signed(x) + ', ' + signed(y);
  const chord = ['⌃','⇧','⌥','⌘','⌃','⇧','⌥','⌘'].filter((_, i) => mods & (1 << i)).join('');
  let result = chord + [y, ...rest].filter(Boolean).map(keyName).join(' ');
  if (mods === 2 && y === 47) result += ' · ?';
  if (y >= 104 && (mods === 3 && y < 112 || mods === 9 && y < 108)) {
    const letter = 'AOEUHTNS←↑↓→'[y - 104 + (mods === 9 ? 8 : 0)];
    result += ' · ' + keys.find(k => k.base === letter).emoji[0];
  }
  return result;
}
function draw(ctx, pixels) {
  const img = ctx.createImageData(100, 310);
  for (let i = 0; i < pixels.length; i += 2) {
    const v = (pixels[i] << 8) | pixels[i + 1];
    img.data[2*i] = (v >> 11) * 255 / 31;
    img.data[2*i+1] = ((v >> 5) & 63) * 255 / 63;
    img.data[2*i+2] = (v & 31) * 255 / 31;
    img.data[2*i+3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}
export class Firmware {
  worker = null;
  ready = false;
  lights = null;
  constructor(update) {
    this.update = update;
    this.lcd = document.createElement('canvas');
    this.lcd.width = 100;
    this.lcd.height = 310;
    this.context = this.lcd.getContext('2d');
    $('#firmware').onclick = () => this.worker ? this.stop() : this.start();
    $('#sample').onchange = e => this.send('sample', { percent: Number(e.target.value) });
    $('#reboot').onclick = () => { this.stop(); this.start(); };
    if (location.hash !== '#preview') this.start();
  }
  start() {
    $('#firmware').setAttribute('aria-pressed', 'true');
    $('#firmware span').textContent = 'Stop firmware';
    $('#telemetry').hidden = false;
    $('#signal').textContent = 'Starting ESP32-S3';
    $('#packet').textContent = '';
    $('#processor').textContent = '';
    $('#sample').selectedIndex = 0;
    this.context.clearRect(0,0,100,310);
    try {
      const url = URL.createObjectURL(new Blob([WORKER_SOURCE], {type:'text/javascript'}));
      const worker = this.worker = new Worker(url);
      URL.revokeObjectURL(url);
      worker.onmessage = ({ data }) => {
        if (worker === this.worker) this.receive(data);
      };
      worker.onerror = () => { if (worker === this.worker) this.stop(true); };
      const source = window.firmwareEmbedded
        ? Uint8Array.from(atob(window.firmwareEmbedded), c => c.charCodeAt(0))
        : new URL(BOARD_URL, location.href).href;
      worker.postMessage({ action:'boot', source });
    } catch { this.stop(true); }
  }
  stop(failed = false) {
    this.worker?.terminate();
    this.worker = this.lights = null;
    this.ready = false;
    $('#firmware').setAttribute('aria-pressed', 'false');
    $('#firmware span').textContent = failed ? 'Retry firmware' : 'Run firmware';
    $('#telemetry').hidden = !failed;
    $('#signal').textContent = failed ? 'Couldn’t start emulator' : '';
    $('#packet').textContent = '';
    $('#machine-info').hidden = true;
    $('#processor').textContent = '';
    this.update('base', null);
  }
  send(action, detail) {
    this.worker?.postMessage({action, ...detail});
  }
  key(k, down) {
    this.send(down === undefined ? 'tap' : 'edge', {pos: k.r * 14 + k.c, down});
  }
  receive({ error, stage, reports, pixels, lit, mode, insns, note, frame }) {
    const label = $('#signal'), packet = $('#packet');
    if (error) return this.stop(true);
    if (stage) { label.textContent = stage; return; }
    if (!this.ready) {
      this.ready = true;
      $('#machine-info').hidden = false;
      label.textContent = 'ESP32-S3 · 0.2.24';
      packet.textContent = 'Click a key for USB output';
    }
    $('#processor').textContent = (insns / 1e6).toFixed(1) + 'M instructions · LCD frame ' + frame;
    const active = reports.filter(row => row.slice(1).some(Boolean));
    const last = active.filter(row => row[0] !== 1 || row[3]).at(-1) || active.at(-1);
    if (note) {
      label.textContent = note;
      packet.textContent = '';
    } else if (last) {
      label.textContent = describe(last);
      packet.textContent = 'HID ' + hex(last);
    }
    const changed = mode && this.lights?.join() !== lit.join();
    if (mode) this.lights = lit;
    if (pixels) draw(this.context, pixels);
    if (changed || pixels) this.update(mode, this.lcd);
  }
}

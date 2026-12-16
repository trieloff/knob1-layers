// The viewer is a USB host and a set of switches. Only the guest decides what
// those switches do. Keep the CPU and its generated hot blocks off the UI thread.
import { createJitHost } from '../emulator/jit.mjs';
import { keys } from './layout.js';

const LEFT = 71, RIGHT = 80, B = 62, SPACE = 76, SLASH = 39;
const held = new Set();
let cpu, frame = 0, timer, remaining, lastMode = 'base', reports = [];
const bytes = (offset, n) => new Uint8Array(cpu.memory.buffer, offset, n);
const jit = createJitHost(() => cpu);
function report(offset, n) {
  reports.push(Array.from(bytes(offset, n)));
}

// Unpack PG0 on both LED controllers. Each slot spans three color channels.
function lamps() {
  const mask = bytes(cpu.lights(), 48);
  const lit = [];
  for (const { r, c } of keys) {
    const led = r < 4 ? 4 * c + 3 - r : r === 4 ? 66 + 4 * (c ? c + 1 : c) : 65 + 4 * c;
    const chip = Number(led >= 64), slot = led - chip * 63;
    const sink = (slot % 4) * 48 + (slot >> 2);
    const i = chip * 24 + (sink >> 3);
    if ((mask[i] | mask[i + 2] | mask[i + 4]) & (1 << (sink % 8))) lit.push(14 * r + c);
  }
  return lit;
}
function layer(lit = lamps()) {
  // Ignore partially written masks between two I²C transactions.
  return ({ 0: 'base', 16: 'num', 13: 'mouse', 12: 'emoji' })[lit.length];
}
function publish(note = '') {
  const lit = lamps();
  const mode = layer(lit);
  if (mode) lastMode = mode;
  const pixels = frame !== cpu.frame() ? bytes(cpu.pixels(), 62000).slice() : null;
  frame = cpu.frame();
  postMessage({ ready: true, mode, lit, pixels, frame, reports, note, insns: cpu.insns() });
  reports = [];
}
async function boot(source) {
  postMessage({ stage: 'Loading ESP32-S3' });
  const reply = typeof source === 'string' ? await fetch(source) : new Response(source);
  if (!reply.ok) throw Error('Missing emulator');
  const data = await reply.arrayBuffer();
  const wasm = new Uint8Array(data)[0] === 31
    ? await new Response(new Response(data).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    : data; // Some hosts serve .gz with Content-Encoding already set.
  const instance = await WebAssembly.instantiate(wasm, { env: { ...jit.imports, report } });
  cpu = instance.instance.exports;
  postMessage({ stage: 'Booting Layers 0.2.24' });
  cpu.idle(4000);
  postMessage({ stage: 'Connecting virtual USB' });
  cpu.connect();
  cpu.run(360);
  if (!cpu.frame()) throw Error('LCD did not start');
  publish();
}
function edge(pos, down) {
  if (held.has(pos) === down) return;
  if (down) held.add(pos);
  else held.delete(pos);
  cpu.key(pos, down);
  cpu.run(18);
}
function tap(pos) {
  edge(pos, true);
  edge(pos, false);
}
// Layer buttons are switch macros, never writes to the guest's layer state.
function select(target) {
  if (layer() === target) return;
  if (held.has(LEFT)) edge(LEFT, false);
  cpu.run(24);
  if (layer() === 'emoji') tap(SPACE);
  if (layer() === 'mouse') tap(RIGHT);
  if (target === 'num') edge(LEFT, true);
  if (target === 'mouse') tap(RIGHT);
  // The explicit layer shortcut starts after the in-word BB guard expires.
  if (target === 'emoji') { cpu.run(180); tap(B); tap(B); }
}
function turn(index, ticks) {
  const shift = 2 + 2 * index;
  for (let i = 0; i < Math.min(12, Math.abs(ticks)); ++i) {
    for (const v of ticks > 0 ? [2, 0, 1, 3] : [1, 0, 2, 3]) {
      cpu.dials(255 ^ ((3 ^ v) << shift));
      cpu.run(10);
    }
  }
}
// Let debounce, tap timers and LCD writes finish. Pause between interactions.
// Brief slices keep release events responsive even on relatively slow machines.
function advance() {
  cpu.run(20);
  remaining -= 20;
  publish();
  if (remaining > 0) timer = setTimeout(advance, 0);
}
function input({ action, pos, down, target, ticks, index, percent }) {
  clearTimeout(timer);
  let note = '';
  const mode = layer() || lastMode;
  if (action === 'select') select(target);
  else if (action === 'turn') turn(index, ticks);
  else if (action === 'sample') {
    select('base');
    cpu.sample(percent);
    note = 'Sample bb status · ' + percent + '%';
  } else if (down !== false && ((mode === 'mouse' && [1,2,3,9].includes(pos)) ||
             (['mouse','num'].includes(mode) && [10,11,12].includes(pos)))) {
    note = pos === 9 ? 'Charger unavailable' : 'Virtual USB only';
  } else if (action === 'edge') edge(pos, down);
  else if (pos === LEFT && mode !== 'emoji') edge(LEFT, !held.has(LEFT));
  else tap(pos);
  publish(note);
  remaining = Array.from(held).some(p => p !== LEFT) ? 2500 : 200;
  // Give pointer users time to repeat B or /. Both taps still pass through
  // the binary's own 35/75 ms tap window, on the emulated clock.
  const repeat = action === 'tap' && (pos === B || pos === SLASH) && mode === 'base';
  timer = setTimeout(advance, repeat ? 330 : 0);
}
function fail(error) {
  clearTimeout(timer);
  postMessage({ error: String(error) });
}
// Preserve switch order even when a visitor clicks during the download.
let booted;
self.onmessage = ({ data }) => {
  if (data.action === 'boot') booted = boot(data.source).catch(fail);
  else booted.then(() => { if (cpu) input(data); }).catch(fail);
};
self.onerror = (message) => fail(message);

import wav from './switches.wav';

// Eleven isolated down/up pairs, sampled from this board. The last three
// are fuller impacts for wide keys. Each half has a 72 ms decaying tail.
const frames = 1728;
const rate = 24000;
const duration = frames / rate;
const pairs = 11;
const storageKey = 'knob1.sound';
let context, buffer, bus, enabled = true;
try { enabled = localStorage.getItem(storageKey) !== 'off'; } catch {}

function prepare() {
  if (!context) {
    context = new AudioContext({ latencyHint: 'interactive' });
    bus = context.createGain();
    bus.connect(context.destination);
    // This is a fixed-format 16-bit mono RIFF file. Reading the PCM in
    // memory keeps the first edge synchronous and the offline viewer local.
    buffer = context.createBuffer(1, frames * pairs * 2, rate);
    const out = buffer.getChannelData(0);
    const data = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
    for (let i = 0; i < out.length; i++) out[i] = data.getInt16(44 + 2 * i, true) / 32768;
  }
  if (context.state !== 'running') context.resume().catch(() => {});
}

function play(pair, edge) {
  if (!enabled) return;
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = pair.speed;
  source.connect(bus);
  source.start(Math.max(context.currentTime, pair.start + edge * 0.035),
    (pair.slot * 2 + edge) * duration, duration);
}

let last = -1;
export function strike(key) {
  if (!enabled || !key || !window.AudioContext) return;
  try {
    prepare();
    const wide = key.width >= 1.75;
    const min = wide ? 8 : 0, n = wide ? 3 : 8;
    let slot = min + Math.floor(Math.random() * n);
    if (slot === last) slot = min + (slot + 1 - min) % n;
    last = slot;
    const pair = { slot, start: context.currentTime, speed: 0.982 + Math.random() * 0.036 };
    play(pair, 0);
    return () => {
      // Some mobile browsers grant audio playback only on touch release.
      if (enabled && context.state === 'suspended') context.resume().catch(() => {});
      play(pair, 1);
    };
  } catch {
    // Sound is optional. The model still works with audio restricted.
    return undefined;
  }
}

export function soundControl(button) {
  function update() {
    button.setAttribute('aria-pressed', String(enabled));
    button.title = enabled ? 'Mute key sounds' : 'Enable key sounds';
    button.disabled = !window.AudioContext;
  }
  button.onclick = () => {
    enabled = !enabled;
    try { localStorage.setItem(storageKey, enabled ? 'on' : 'off'); } catch {}
    if (bus) bus.gain.setTargetAtTime(enabled ? 1 : 0, context.currentTime, 0.003);
    update();
    if (enabled) strike({ width: 1 })?.();
  };
  update();
}

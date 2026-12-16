// The numbers are row and column in the 6 × 14 switch matrix (Layout.h).
// Widths and offsets are in one-key pitches, measured on the ANSI photograph.
const functions = Array.from({ length: 12 }, (_, i) => 'F' + (i + 1));
const rows = [
  ['esc', ...functions, 'del'],
  ['`', ...'1234567890[]', 'backspace'],
  ['tab', ..."',.PYFGCRL/=\\"],
  ['caps', ...'AOEUIDHTNS-', 'return'],
  ['shift', ...';QJKXBMWVZ', 'shift', '↑'],
  ['ctrl', 'FP', 'alt', 'cmd', null, null, 'Space', null, null, 'ctrl', 'FP', '←', '↓', '→'],
];
const widths = [
  { 0: 1.5, 13: 1.5 },
  { 13: 2 },
  { 0: 1.75, 13: 1.25 },
  { 0: 2, 12: 2 },
  { 0: 2.25, 11: 1.75 },
  { 3: 1.25, 6: 6.25, 10: 1.5 },
];
const shifted = Object.fromEntries(
  [..."`1234567890[]',./=\\-;"].map((c, i) => [c, '~!@#$%^&*(){}"<>?+|_:'[i]]),
);
const swaps = { U: 'F', H: 'J', F: 'U', J: 'H' };
const holds = {
  A: 'Left Control',
  O: 'Left Option',
  E: 'Left Command',
  U: 'Left Shift',
  H: 'Right Shift',
  T: 'Right Command',
  N: 'Left Option',
  S: 'Right Control',
};
const doubles = { A: 'ä', O: 'ö', E: '€', U: 'ü', '`': '⸺', "'": '«', ',': '»', '.': '…', '-': '—', '/': '?' };
const names = {
  ctrl: 'Control',
  alt: 'Option',
  cmd: 'Command',
  esc: 'Escape',
  del: 'Forward delete',
  backspace: 'Backspace',
  tab: 'Tab',
  caps: 'Caps Lock',
  return: 'Return',
  shift: 'Shift',
  '←': 'Left arrow',
  '→': 'Right arrow',
  '↓': 'Down arrow',
  '↑': 'Up arrow',
};

const emoji = {
  A: ['😉', 'Wink'],
  O: ['🚀', 'Rocket'],
  E: ['😀', 'Grinning face'],
  U: ['👍', 'Thumbs up'],
  H: ['🙏', 'Folded hands'],
  T: ['👀', 'Eyes'],
  N: ['✅', 'Check mark'],
  S: ['🧵', 'Thread'],
  '←': ['👈', 'Pointing left'],
  '↑': ['👆', 'Pointing up'],
  '↓': ['👇', 'Pointing down'],
  '→': ['👉', 'Pointing right'],
};

const pad = ['789/*', '456-+', '123=.'];
const transport = {
  10: ['Pair', 'Pair device'],
  11: ['Link', 'Reconnect device'],
  12: ['USB', 'Switch to USB'],
};
const mouse = {
  '0-1': ['Mac', 'Slot 1 · Mac'],
  '0-2': ['Vision', 'Slot 2 · Vision Pro'],
  '0-3': ['iOS', 'Slot 3 · iPhone / iPad'],
  '0-9': ['Charge', 'Charging control'],
  '4-1': ['L', 'Left click'],
  '4-2': ['R', 'Right click'],
  '4-12': ['↑', 'Move up'],
  '5-11': ['←', 'Move left'],
  '5-12': ['↓', 'Move down'],
  '5-13': ['→', 'Move right'],
};
export const keys = rows.flatMap((row, r) => {
  let start = -8;
  return row.flatMap((base, c) => {
    if (!base) return [];
    const id = r + '-' + c,
      width = widths[r][c] || 1;
    const cap = swaps[base] || (id === '5-9' ? 'alt' : base);
    const arrow = '←↓↑→'.includes(base);
    const k = {
      id,
      r,
      c,
      base,
      cap,
      width,
      x: start + width / 2,
      z: r - 2.5,
      shift: shifted[base],
      hold: holds[base],
      double: doubles[base],
      emoji: emoji[base],
      arrow,
      homing: base === 'U' || base === 'H' || base === '↑',
      accent: arrow || base === 'esc',
      fp: id === '5-1' ? 'num' : id === '5-10' ? 'mouse' : null,
      pad: id === '5-6' ? '0' : c >= 6 ? pad[r - 2]?.[c - 6] : undefined,
      transport: r === 0 && transport[c],
      mouse: mouse[id] || (r === 0 && transport[c]),
    };
    start += width;
    return k;
  });
});

export const layers = { base: 'Dvorak', num: 'Numpad', mouse: 'Mouse', emoji: 'Emoji' };
export function mapping(k, layer) {
  if (layer === 'emoji' && k.emoji) return { text: k.emoji[0], kind: 'emoji', lit: true };
  if (layer === 'num' && k.pad) return { text: k.pad, kind: 'pad', lit: true };
  if (layer === 'num' && k.transport) return { text: k.transport[0], kind: 'transport', lit: false };
  if (layer === 'mouse' && k.mouse) return { text: k.mouse[0], kind: 'mouse', lit: true };
  return { text: k.cap, kind: 'base', lit: false };
}

export function describe(k, layer) {
  if (layer === 'emoji') {
    if (!k.emoji) return ['Exit Emoji', 'This press returns to Dvorak without typing'];
    const position = k.cap === k.base ? k.base : k.cap + ' cap → ' + k.base;
    return [k.emoji[0] + '  ' + k.emoji[1], position + ' · Tap again to repeat'];
  }
  if (layer === 'base' && k.id === '4-6') {
    return ['B · Double-tap for Emoji', 'Hold for the emoji palette (Control + Command + Space)'];
  }
  if (k.fp)
    return k.fp === 'num'
      ? ['Left FP · Numpad', layer === 'num' ? 'Click to return' : 'Click to toggle or hold to preview']
      : ['Right FP · Mouse', layer === 'mouse' ? 'Click to return' : 'Click to switch layers'];
  const mapped = mapping(k, layer);
  const position = k.cap === k.base ? k.base : k.base + ' on the ' + k.cap + ' cap';
  if (mapped.kind === 'pad')
    return ['Numpad  ' + k.pad, position + (k.pad === '5' ? ' · Right homing bump' : '')];
  if (mapped.kind === 'mouse' || mapped.kind === 'transport') {
    const [, action] = k.mouse;
    const extra =
      k.id === '0-9'
        ? ' · Hold 2 s to start, tap to stop'
        : k.arrow
          ? ' · Hold to accelerate'
          : k.id === '4-1'
            ? ' · Hold to drag'
            : '';
    return [action, (names[k.base] || k.base) + extra];
  }
  const lines = [];
  if (k.hold) lines.push('Hold for ' + k.hold);
  if (layer === 'base' && k.double) {
    lines.push(k.id === '1-0' ? 'Double-tap grave for ⸺ via BetterTouchTool' : 'Double-tap for ' + k.double);
  }
  if (k.shift) lines.push(k.id === '1-0' ? 'Shift + grave for ~' : 'Shift for ' + k.shift);
  if (k.base === 'Space' && layer === 'base') lines.push('Also ; Q J K or M W V Z together');
  if (k.id === '5-9') return ['Right Control', 'Printed Alt · Mapped to Control'];
  if (k.cap !== k.base) {
    return [k.cap + ' cap  →  ' + k.base, lines.join(' · ') || 'macOS Dvorak'];
  }
  return [
    k.id === '1-0' ? 'Grave (' + k.base + ')' : names[k.base] || k.base,
    lines.join(k.id === '1-0' ? '\n' : ' · '),
  ];
}

// A short left click latches the preview. Holding it follows the actual momentary gesture.
export class Layers {
  current = 'base';
  prior = 'base';
  lastB = null;
  // Browser taps have a more forgiving interval than the hardware. This
  // uses completed taps rather than dblclick so touch and mouse behave alike.
  pressKey(k, down, up) {
    const before = this.current;
    const previousB = this.lastB;
    this.lastB = null;
    if (before === 'emoji') {
      // Consume the first unmapped key, including either FP key.
      if (!k.emoji) this.select('base');
    } else if (before === 'base' && k.id === '4-6' && up - down < 300) {
      if (previousB !== null && down - previousB <= 360) this.select('emoji');
      else this.lastB = up;
    } else if (k.fp) {
      this.tap(k.fp);
    }
    return before !== this.current;
  }
  select(layer) {
    this.lastB = null;
    this.prior = layer === 'num' && this.current === 'mouse' ? 'mouse' : 'base';
    this.current = layer;
  }
  tap(fp) {
    this.select(this.current === fp ? (fp === 'num' ? this.prior : 'base') : fp);
  }
}

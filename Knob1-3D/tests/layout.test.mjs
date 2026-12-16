import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keys, Layers, describe, mapping } from '../src/layout.js';
const at = (id) => keys.find((k) => k.id === id);
const output = (char) => keys.find((k) => k.base === char);
const illuminated = (layer) => keys.filter((k) => mapping(k, layer).lit);

test('ANSI switch matrix, stagger and row boundaries', () => {
  assert.equal(keys.length, 78);
  assert.equal(new Set(keys.map((k) => k.id)).size, 78);
  for (const [index, length] of [14, 14, 14, 13, 13, 10].entries()) {
    const row = keys.filter((k) => k.r === index);
    assert.equal(row.length, length);
    assert.equal(row[0].x - row[0].width / 2, -8);
    assert.equal(row.at(-1).x + row.at(-1).width / 2, index === 5 ? 8 : 7);
    for (let i = 1; i < length; i++)
      assert.equal(row[i].x - row[i - 1].x, (row[i].width + row[i - 1].width) / 2);
  }
  assert.deepEqual(
    keys.filter((k) => k.r === 5).map((k) => k.c),
    [0, 1, 2, 3, 6, 9, 10, 11, 12, 13],
  );
  assert.equal(at('5-1').fp, 'num');
  assert.equal(at('5-10').fp, 'mouse');
  assert.equal(at('5-9').base, 'ctrl');
});

test('macOS Dvorak, original bumps and displaced U and H caps', () => {
  assert.equal(illuminated('base').length, 0);
  assert.equal(
    keys
      .filter((k) => k.base.length === 1 && !k.arrow)
      .map((k) => k.base)
      .join(''),
    "`1234567890[]',.PYFGCRL/=\\AOEUIDHTNS-;QJKXBMWVZ",
  );
  assert.deepEqual(
    keys.filter((k) => k.homing).map((k) => [k.id, k.cap, k.base]),
    [
      ['3-4', 'F', 'U'],
      ['3-7', 'J', 'H'],
      ['4-12', '↑', '↑'],
    ],
  );
  assert.equal(at('2-6').cap, 'U');
  assert.equal(at('4-3').cap, 'H');
  assert.equal(at('2-6').base, 'F');
  assert.equal(at('4-3').base, 'J');
  assert.deepEqual(
    keys.filter((k) => k.hold).map((k) => k.hold),
    [
      'Left Control',
      'Left Option',
      'Left Command',
      'Left Shift',
      'Right Shift',
      'Right Command',
      'Left Option',
      'Right Control',
    ],
  );
});

test('base-only double taps including unshifted grave', () => {
  const results = { A: 'ä', O: 'ö', U: 'ü', E: '€', "'": '«', ',': '»', '.': '…', '-': '—', '/': '?', '`': '⸺' };
  for (const [ch, target] of Object.entries(results)) {
    const k = output(ch);
    const gesture = ch === '`' ? 'Double-tap grave for ' : 'Double-tap for ';
    assert.ok(describe(k, 'base')[1].includes(gesture + target));
    assert.ok(!describe(k, 'mouse')[1].includes('Double-tap'));
  }
  assert.equal(output('`').shift, '~');
  assert.match(describe(output('/'), 'mouse')[1], /Shift for \?/);
  assert.match(describe(output('`'), 'base')[1], /Double-tap grave for ⸺/);
});
test('only pad and Space illuminate on left FP, transport shortcuts remain unlit', () => {
  const pad = illuminated('num');
  assert.equal(pad.length, 16);
  assert.equal(pad.map((k) => k.pad).join(''), '789/*456-+123=.0');
  assert.equal(pad.map((k) => k.base).join(''), 'FGCRLDHTNSBMWVZSpace');
  assert.equal(at('3-7').pad, '5');
  for (const [i, name] of ['Pair', 'Link', 'USB'].entries()) {
    assert.deepEqual(mapping(at('0-' + (i + 10)), 'num'), { text: name, kind: 'transport', lit: false });
  }
});
test('13 mouse-mode positions and exact device assignments', () => {
  assert.deepEqual(
    illuminated('mouse').map((k) => k.base),
    ['F1', 'F2', 'F3', 'F9', 'F10', 'F11', 'F12', ';', 'Q', '↑', '←', '↓', '→'],
  );
  assert.deepEqual(
    illuminated('mouse').map((k) => k.mouse[1]),
    [
      'Slot 1 · Mac',
      'Slot 2 · Vision Pro',
      'Slot 3 · iPhone / iPad',
      'Charging control',
      'Pair device',
      'Reconnect device',
      'Switch to USB',
      'Left click',
      'Right click',
      'Move up',
      'Move left',
      'Move down',
      'Move right',
    ],
  );
});
test('toggling the latched preview restores the prior layer', () => {
  const l = new Layers();
  for (const [key, expected] of [
    ['num', 'num'],
    ['num', 'base'],
    ['mouse', 'mouse'],
    ['num', 'num'],
    ['num', 'mouse'],
    ['mouse', 'base'],
    ['num', 'num'],
    ['mouse', 'mouse'],
    ['mouse', 'base'],
  ]) {
    l.tap(key);
    assert.equal(l.current, expected);
  }
});

test('Emoji uses precisely eight home mods and the four directional keys', () => {
  const results = {
    A: '😉',
    O: '🚀',
    E: '😀',
    U: '👍',
    H: '🙏',
    T: '👀',
    N: '✅',
    S: '🧵',
    '←': '👈',
    '↑': '👆',
    '↓': '👇',
    '→': '👉',
  };
  const lit = illuminated('emoji');
  assert.equal(lit.length, 12);
  for (const k of lit) {
    assert.ok(k.hold || k.arrow);
    assert.deepEqual(mapping(k, 'emoji'), { text: results[k.base], kind: 'emoji', lit: true });
    assert.ok(describe(k, 'emoji')[0].includes(results[k.base]));
  }
  assert.equal(mapping(at('3-4'), 'emoji').text, '👍');
  assert.equal(mapping(at('3-7'), 'emoji').text, '🙏');
  assert.equal(at('4-6').base, 'B');
  assert.match(describe(at('4-6'), 'base')[1], /Control \+ Command \+ Space/);
});
test('Emoji needs two short B taps on base, stays active on repeats and consumes its exit key', () => {
  const state = new Layers();
  const B = at('4-6');
  const tap = (k, start, duration = 55) => state.pressKey(k, start, start + duration);
  tap(B, 0);
  tap(B, 700);
  assert.equal(state.current, 'base', 'slow taps');
  tap(output('A'), 800);
  tap(B, 900);
  assert.equal(state.current, 'base', 'intervening A');
  tap(B, 1010, 600);
  assert.equal(state.current, 'base', 'hold is descriptive only');
  tap(B, 1800);
  tap(B, 1900);
  assert.equal(state.current, 'emoji');
  for (const k of illuminated('emoji')) {
    assert.equal(tap(k, 2000), false);
    assert.equal(tap(k, 2100), false);
    assert.equal(state.current, 'emoji');
  }
  for (const k of keys.filter((k) => !k.emoji)) {
    state.select('emoji');
    assert.equal(tap(k, 3000), true);
    assert.equal(state.current, 'base', k.id);
    assert.equal(state.lastB, null);
  }
  for (const layer of ['num', 'mouse']) {
    state.select(layer);
    tap(B, 4000);
    tap(B, 4100);
    assert.equal(state.current, layer);
  }
});

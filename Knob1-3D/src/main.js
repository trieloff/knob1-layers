import { Firmware } from './firmware.js';
import { Keyboard } from './model.js';
import { soundControl, strike } from './sound.js';
import { keys, layers, Layers, describe } from './layout.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const canvas = $('#model'),
  book = $('#guidebook'),
  tooltip = $('#tip');
const state = new Layers();
const install = $('#install-guide');
const hints = {
  base:
    (matchMedia('(pointer:coarse)').matches ? 'Tap' : 'Click') +
    ' either <kbd>FP</kbd> key · Double-tap <kbd>B</kbd> for Emoji',
  emoji: 'Tap a violet key to repeat · Any other key exits',
  num: 'Left <kbd>FP</kbd> · Right bump is 5 · Space is 0',
  mouse: 'Right <kbd>FP</kbd> · <kbd>;</kbd> <kbd>Q</kbd> click · Arrows move',
};
const imagePath = (layer) => window.framesEmbedded?.[layer] || './display-assets/' + layer + '.png';
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
let firmware, model,
  tipItem,
  tipTimer,
  dismissTimer,
  topView = false,
  level = 45;
let gesture = null;
const pointers = new Map();

function refresh() {
  const layer = state.current;
  canvas.dataset.layer = layer;
  model.setLayer(layer, firmware?.lights);
  $$('#guide-tabs button,.layers button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.layer === layer));
  });
  $$('[data-page]').forEach((page) => (page.hidden = page.dataset.page !== layer));
  const preview = $('#preview');
  preview.src = firmware?.ready ? firmware.lcd.toDataURL() : imagePath(layer);
  $('#caption').textContent = firmware?.ready ? 'Live LCD' : 'Display preview';
  preview.alt = layers[layer] + ' display preview';
  $('#hint').innerHTML = hints[layer];
  clearTip();
}
function deviceUpdate(mode, lcd) {
  model.liveDisplay(lcd);
  if (mode) state.select(mode);
  refresh();
}
function select(layer) {
  if (firmware?.worker) return firmware.send('select', {target:layer});
  if (layer === state.current) return;
  state.select(layer);
  refresh();
}
function clearTip() {
  clearTimeout(tipTimer);
  clearTimeout(dismissTimer);
  tipItem = null;
  tooltip.hidden = true;
}
function overlays() {
  const { zoom, panX, panY } = model.view;
  const close = zoom > 1.085 || Math.abs(panX) > 0.06 || Math.abs(panY) > 0.035;
  document.querySelector('main').classList.toggle('inspecting', close);
  placeTip();
}
function placeTip() {
  if (!tipItem) return;
  const { x, y } = model.project(tipItem);
  const w = tooltip.offsetWidth,
    h = tooltip.offsetHeight;
  const offset = Math.min(model.scale * 0.61, 100);
  tooltip.style.left = clamp(x - w / 2, 10, model.width - w - 10) + 'px';
  const ty = y - h - offset < 12 ? y + offset : y - h - offset;
  tooltip.style.top = clamp(ty, 8, model.height - h - 8) + 'px';
}
function showTip(item, detail, temporary = false) {
  clearTip();
  if (!item || book.open) return;
  tipItem = item;
  const [name, info] =
    item.type === 'key'
      ? describe(item.k, state.current)
      : item.type === 'screen'
        ? ['Layer display', 'Click to enlarge']
        : [item.i === 0 ? 'Volume' : 'Undo / Redo', detail || 'Drag left or right to preview'];
  tooltip.querySelector('strong').textContent = name;
  tooltip.querySelector('span').textContent = info;
  tooltip.hidden = false;
  placeTip();
  if (temporary) dismissTimer = setTimeout(clearTip, 2200);
}
function hover(item) {
  if (model.over === item) return;
  clearTip();
  model.over = item;
  canvas.style.cursor = item?.type === 'dial' ? 'ew-resize' : item ? 'pointer' : 'grab';
  if (item) tipTimer = setTimeout(() => showTip(item), 280);
  model.invalidate();
}
function turn(item, step) {
  firmware.send('turn', {index:item.i, ticks:step});
  item.angle -= (step * Math.PI) / 12;
  if (item.i === 0) level = clamp(level + step * 5, 0, 100);
  showTip(item, item.i === 0 ? 'Preview · ' + level + '%' : step > 0 ? 'Redo · ⌘⇧Z' : 'Undo · ⌘Z', true);
  model.invalidate();
}
function openGuide(fromScreen = false) {
  book.classList.toggle('preview-first', fromScreen === true);
  hover(null);
  clearTip();
  book.showModal();
  book.scrollTop = 0;
}
function viewFlag(top) {
  topView = top;
  $('#top span').textContent = top ? '3D view' : 'Top view';
  $('#top').setAttribute('aria-label', $('#top span').textContent);
  $('#top').title = 'Switch to ' + $('#top span').textContent + ' (T)';
  $('#flat-icon').toggleAttribute('hidden', top);
  $('#cube-icon').toggleAttribute('hidden', !top);
}
function view(top = false) {
  clearTip();
  hover(null);
  model.reset(top);
  viewFlag(top);
  zoomButtons();
}
function reset() {
  state.lastB = null;
  select('base');
  view();
  level = 45;
  for (const knob of model.knobs) knob.angle = 0;
}
function zoomButtons() {
  $('#out').disabled = model.goal.zoom <= 0.6;
  $('#in').disabled = model.goal.zoom >= 5;
}
function limitPan() {
  const g = model.goal;
  const range = Math.max(0.24, g.zoom * 0.46);
  g.panX = clamp(g.panX, -range, range);
  g.panY = clamp(g.panY, -range, range);
}
function zoom(factor, x = model.width / 2, y = model.height / 2) {
  clearTip();
  hover(null);
  const g = model.goal,
    prev = g.zoom;
  g.zoom = clamp(g.zoom * factor, 0.6, 5);
  g.panX += (x / model.width - 0.5 - g.panX) * (1 - g.zoom / prev);
  g.panY += (y / model.height - 0.5 - g.panY) * (1 - g.zoom / prev);
  limitPan();
  zoomButtons();
  model.invalidate();
}
function rotate(dx, dy) {
  viewFlag(false);
  model.goal.yaw -= dx;
  model.goal.tilt = clamp(model.goal.tilt + dy, 0, 1.48);
  model.invalidate();
}
function pan(dx, dy) {
  model.goal.panX += dx / model.width;
  model.goal.panY += dy / model.height;
  limitPan();
  model.invalidate();
}
function multi() {
  const [a, b] = pointers.values();
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
}
function cancelHold() {
  clearTimeout(gesture?.timer);
  if (gesture?.deviceHold) {
    firmware.key(gesture.item.k, false);
    gesture.deviceHold = false;
  }
  if (gesture?.held) {
    Object.assign(state, gesture.previous);
    gesture.held = false;
    refresh();
  }
}
function pointerDown(e) {
  if (e.button !== 0 && e.button !== 2 && e.button !== 1) return;
  canvas.setPointerCapture(e.pointerId);
  const x = e.clientX,
    y = e.clientY;
  pointers.set(e.pointerId, { x, y });
  hover(null);
  clearTip();
  if (pointers.size > 1) {
    gesture?.releaseSound?.();
    cancelHold();
    gesture = { mode: 'pinch', last: multi(), dragged: true };
    model.down = null;
    model.invalidate();
    return;
  }
  const item = model.pick(x, y);
  const mode = e.button !== 0 || e.shiftKey ? 'pan' : item?.type === 'dial' ? 'turn' : 'orbit';
  gesture = { x, y, sx: x, sy: y, mode, item, ticks: 0, down: e.timeStamp, previous: { ...state } };
  if (mode === 'orbit') {
    model.down = item;
    gesture.releaseSound = strike(item?.k);
  }
  if (firmware.ready && mode === 'orbit' && item?.k) {
    gesture.timer = setTimeout(() => {
      gesture.deviceHold = true;
      firmware.key(item.k, true);
    }, 215);
  } else if (mode === 'orbit' && item?.k?.fp === 'num' && state.current !== 'emoji') {
    gesture.timer = setTimeout(() => {
      gesture.held = true;
      if (state.current !== 'num') select('num');
    }, 280);
  }
  canvas.style.cursor = mode === 'turn' ? 'ew-resize' : 'grabbing';
  model.invalidate();
}
function pointerMove(e) {
  const x = e.clientX,
    y = e.clientY;
  if (!pointers.has(e.pointerId)) {
    if (!gesture && e.pointerType !== 'touch') hover(model.pick(x, y));
    return;
  }
  pointers.set(e.pointerId, { x, y });
  const g = gesture;
  if (!g) return;
  if (g.mode === 'pinch') {
    if (pointers.size < 2) return;
    const now = multi();
    zoom(now.d / g.last.d, g.last.x, g.last.y);
    pan(now.x - g.last.x, now.y - g.last.y);
    g.last = now;
    return;
  }
  if (!g.dragged && Math.hypot(x - g.sx, y - g.sy) < (e.pointerType === 'touch' ? 8 : 4)) return;
  cancelHold();
  g.dragged = true;
  model.down = null;
  if (g.mode === 'turn') {
    const ticks = Math.round((x - g.sx - (y - g.sy)) / 9);
    if (ticks !== g.ticks) turn(g.item, ticks - g.ticks);
    g.ticks = ticks;
  } else if (g.mode === 'pan') pan(x - g.x, y - g.y);
  else rotate((x - g.x) * 0.006, (g.y - y) * 0.006);
  g.x = x;
  g.y = y;
}
function pointerUp(e) {
  const g = gesture;
  pointers.delete(e.pointerId);
  if (!g) return;
  g.releaseSound?.();
  if (pointers.size && g.mode === 'pinch') return;
  const held = g.held || g.deviceHold;
  cancelHold();
  model.down = null;
  const item = g.item;
  gesture = null;
  canvas.style.cursor = 'grab';
  if (e.type === 'pointerup' && !held && !g.dragged && g.mode !== 'pan' && item) {
    if (item.type === 'dial') turn(item, e.clientX < model.project(item).x ? -1 : 1);
    else if (item.type === 'screen') openGuide(true);
    else {
      model.press(item);
      if (firmware.worker) firmware.key(item.k);
      else if (state.pressKey(item.k, g.down, e.timeStamp)) refresh();
      else showTip(item, null, true);
    }
  }
  model.invalidate();
}
function events() {
  soundControl($('#sound'));
  $('#install').onclick = () => {
    clearTip();
    install.showModal();
    install.scrollTop = 0;
  };
  $('#install-close').onclick = () => install.close();
  install.addEventListener('click', (e) => {
    if (e.target !== install) return;
    const b = install.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
      install.close();
  });
  if (location.hash === '#install') $('#install').click();
  canvas.addEventListener('pointerdown', pointerDown);
  canvas.addEventListener('pointermove', pointerMove);
  canvas.addEventListener('pointerleave', () => {
    if (!gesture) {
      hover(null);
      clearTip();
    }
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(type, (e) => {
      if (pointers.has(e.pointerId)) pointerUp(e);
    });
  }
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      zoom(
        Math.exp(-clamp(e.deltaY * (e.deltaMode === 1 ? 0.04 : e.ctrlKey ? 0.009 : 0.0016), -0.38, 0.38)),
        e.clientX,
        e.clientY,
      );
    },
    { passive: false },
  );
  $('#in').onclick = () => zoom(1.25);
  $('#out').onclick = () => zoom(1 / 1.25);
  $('#top').onclick = () => view(!topView);
  $('#reset').onclick = reset;
  $$('button[data-layer]').forEach((button) => (button.onclick = () => select(button.dataset.layer)));
  $$('[data-guide]').forEach((button) => (button.onclick = openGuide));
  $('#close').onclick = () => book.close();
  book.addEventListener('click', (e) => {
    if (e.target !== book) return;
    const b = book.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) book.close();
  });
  // Only react while the viewer itself has focus. No typed characters are stored.
  const releases = new Map();
  window.addEventListener('keyup', (e) => {
    releases.get(e.code)?.();
    releases.delete(e.code);
  });
  window.addEventListener('blur', () => {
    for (const release of releases.values()) release?.();
    releases.clear();
  });
  window.addEventListener('keydown', (e) => {
    if (book.open || install.open || e.metaKey || e.altKey || e.ctrlKey || gesture) return;
    const key = e.key.toLowerCase();
    const action = {
      1: () => select('base'),
      2: () => select('num'),
      3: () => select('mouse'),
      4: () => select('emoji'),
      r: reset,
      escape: reset,
      t: () => view(!topView),
      '+': () => zoom(1.25),
      '=': () => zoom(1.25),
      '-': () => zoom(0.8),
      '?': openGuide,
      arrowleft: () => rotate(0.13, 0),
      arrowright: () => rotate(-0.13, 0),
      arrowup: () => rotate(0, -0.1),
      arrowdown: () => rotate(0, 0.1),
    }[key];
    if (action) {
      e.preventDefault();
      clearTip();
      action();
    } else if (!e.repeat && (e.target === canvas || e.target === document.body)) {
      const base = { ' ': 'Space', Backspace: 'backspace', Enter: 'return' }[e.key] ||
        (e.key.length === 1 ? e.key.toUpperCase() : null);
      const item = model.items.find((item) => item.k?.base === base);
      if (item) {
        if (e.key === ' ') e.preventDefault();
        model.press(item);
        const sound = strike(item.k);
        const device = firmware.ready ? firmware.worker : null;
        if (device) firmware.key(item.k, true);
        releases.set(e.code, () => {
          sound?.();
          if (device && device === firmware.worker) firmware.key(item.k, false);
        });
      }
    }
  });
  new ResizeObserver(() => model.resize()).observe(canvas);
  if (matchMedia('(pointer:coarse)').matches) $('#zoom-hint').textContent = 'Pinch to zoom';
}
async function start() {
  await document.fonts.load('500 21px Inter').catch(() => {});
  model = new Keyboard(canvas, overlays);
  for (const layer of Object.keys(layers)) {
    const image = new Image();
    image.onload = () => model.setImage(layer, image);
    image.src = imagePath(layer);
  }
  for (const output of 'AOEUHTNS←↑↓→') {
    const k = keys.find((key) => key.base === output);
    const cell = document.createElement('span');
    const key = document.createElement('kbd');
    key.textContent = k.base;
    cell.append(key, k.emoji[0]);
    cell.title = k.emoji[1];
    $('#emoji-map').append(cell);
  }
  refresh();
  events();
  firmware = new Firmware(deviceUpdate);
  requestAnimationFrame(() => ($('#loading').hidden = true));
}
start().catch((error) => {
  console.error(error);
  $('#loading span').textContent =
    'This model needs WebGL 2. Open it in a browser with hardware acceleration enabled.';
});

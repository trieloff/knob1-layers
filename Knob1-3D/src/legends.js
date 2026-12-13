import * as THREE from 'three';
import { mapping } from './layout.js';

export function canvasMap(canvas, anisotropy = 4) {
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = anisotropy;
  return map;
}

function pen(ctx) {
  const line = (...points) => {
    ctx.beginPath();
    for (let i = 0; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.stroke();
  };
  const rect = (x, y, w, h, r = 0, fill = false) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) ctx.fill();
    else ctx.stroke();
  };
  const circle = (x, y, r) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  };
  return { line, rect, circle };
}

// Small, hand-drawn front legends on the function row. The key sends plain F1–F12.
function functionIcon(ctx, n) {
  const { line, rect, circle } = pen(ctx);
  if (n <= 2) {
    if (n === 1) ctx.scale(0.8, 0.8);
    circle(0, 0, 2.7);
    for (let j = 0; j < 8; j++) {
      line(0, 5, 0, 6.6);
      ctx.rotate(Math.PI / 4);
    }
  } else if (n === 3) {
    rect(-6, -6, 5, 4, 1);
    rect(-6, 0.5, 5, 5.5, 1);
    rect(1.5, -6, 5, 12, 1);
  } else if (n === 4) {
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) rect(4.7 * i - 1.3, 4.7 * j - 1.3, 2.6, 2.6, 0.65);
  } else if (n <= 6) {
    line(-4, 2, 4, 2);
    for (let i = -2; i <= 2; i++) {
      ctx.save();
      ctx.translate(0, 2);
      ctx.rotate(i * 0.53);
      line(0, -4, 0, n === 5 ? -4.6 : -6.6);
      ctx.restore();
    }
  } else if (n === 7 || n === 9) {
    if (n === 7) ctx.scale(-1, 1);
    line(-6, -4, -1, 0, -6, 4, -6, -4);
    line(-0.5, -4, 4.5, 0, -0.5, 4, -0.5, -4);
    line(6, -4, 6, 4);
  } else if (n === 8) {
    line(-5, -4, -0.4, 0, -5, 4, -5, -4);
    line(2, -4, 2, 4);
    line(5, -4, 5, 4);
  } else {
    line(-6, -2, -4, -2, -1, -4.5, -1, 4.5, -4, 2, -6, 2, -6, -2);
    if (n === 10) {
      line(2, -1.7, 5.4, 1.7);
      line(5.4, -1.7, 2, 1.7);
    } else
      for (let radius = 4; radius <= (n === 12 ? 8 : 4); radius += 3.5) {
        ctx.beginPath();
        ctx.arc(-1, 0, radius, -0.78, 0.78);
        ctx.stroke();
      }
  }
}

function arrow(ctx, text) {
  const { line } = pen(ctx);
  ctx.rotate(('→↓←↑'.indexOf(text) * Math.PI) / 2);
  ctx.lineWidth = 1.65;
  line(-7, 0, 7, 0);
  line(1, -6, 7, 0, 1, 6);
}
function command(ctx) {
  const { line } = pen(ctx);
  line(-3, -5.5, -3, 5.5);
  line(3, -5.5, 3, 5.5);
  line(-5.5, -3, 5.5, -3);
  line(-5.5, 3, 5.5, 3);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(5.5, -5.5, 2.5, Math.PI, Math.PI / 2);
    ctx.stroke();
    ctx.rotate(Math.PI / 2);
  }
}
function option(ctx) {
  const { line } = pen(ctx);
  line(-6, -4, -2, -4, 2, 4, 6, 4);
  line(2, -4, 6, -4);
}
function mouseButton(ctx, text) {
  const { line, rect } = pen(ctx);
  rect(-5, -7, 10, 14, 4.8);
  line(0, -7, 0, -1);
  line(-5, -1, 5, -1);
  rect(text === 'L' ? -4.5 : 0.6, -6, 3.8, 4.5, 1.5, true);
}

// Coordinates use hundredths of a key pitch. This texture follows the actual
// sculpted surface, including when the cap is raised, tilted or viewed edge-on.
export function legend(k, layer, anisotropy) {
  const m = mapping(k, layer);
  const surface = document.createElement('canvas');
  surface.width = Math.ceil(256 * k.width);
  surface.height = 256;
  const ctx = surface.getContext('2d');
  ctx.fillStyle = k.accent ? '#de470d' : '#fff';
  if (m.kind === 'emoji') {
    // Tint the polymer, leaving the full-color system glyph unfiltered.
    const violet = ctx.createRadialGradient(128, 106, 16, 128, 106, 139);
    violet.addColorStop(0, '#d7c3ff');
    violet.addColorStop(0.71, '#b484fa');
    violet.addColorStop(1, '#975bff');
    ctx.fillStyle = violet;
  }
  ctx.fillRect(0, 0, surface.width, surface.height);
  ctx.translate(surface.width / 2, 128);
  ctx.scale(2.56, 2.56);
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const ink = (color) => {
    ctx.fillStyle = ctx.strokeStyle = color;
  };
  const type = (text, y, size = 21, weight = 460, x = 0) => {
    ctx.font = weight + ' ' + size + 'px Inter, Arial, sans-serif';
    ctx.fillText(text, x, y + size * 0.355);
  };
  const draw = (fn, x = 0, y = 0, scale = 1, ...args) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.lineWidth = 1.15;
    fn(ctx, ...args);
    ctx.restore();
  };
  const { line, rect } = pen(ctx);
  const color = '#212125';
  ink(color);
  if (m.kind === 'emoji') {
    ctx.save();
    ctx.font = '38px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif';
    const bounds = ctx.measureText(m.text);
    const h = bounds.actualBoundingBoxAscent + bounds.actualBoundingBoxDescent;
    const w = bounds.actualBoundingBoxLeft + bounds.actualBoundingBoxRight;
    const size = 38 / Math.max(w, h, 1);
    ctx.translate(0, -9);
    ctx.scale(size, size);
    ctx.fillText(
      m.text,
      (bounds.actualBoundingBoxLeft - bounds.actualBoundingBoxRight) / 2,
      (bounds.actualBoundingBoxAscent - bounds.actualBoundingBoxDescent) / 2,
    );
    ctx.restore();
    ink('#361863');
    if (k.arrow) draw(arrow, 0, k.homing ? 15 : 19, 0.75, k.base);
    else type(k.base, k.homing ? 15 : 19, 12.5, 720);
  } else if (m.kind === 'pad') {
    const operator = k.c > 8;
    ink(k.pad === '5' ? '#085c42' : operator ? '#823308' : '#1f2629');
    type(m.text, k.pad === '0' ? -1 : -6, 32, 640);
    if (k.pad !== '0') type(k.base, k.homing ? 13 : 16, 13, 620);
  } else if (m.kind === 'mouse' || m.kind === 'transport') {
    if (k.arrow) {
      ink('#fff9ec');
      draw(arrow, 0, k.homing ? -4 : 0, 1.62, k.base);
    } else if (k.r === 4) {
      draw(mouseButton, -10, -6, 1.55, m.text);
      type(m.text, -6, 22, 650, 11);
      type(k.base, 16, 15, 600);
    } else {
      type(k.base, -17, 13, 540);
      if (k.c === 2) {
        type('Vision', 0, 15, 700);
        type('Pro', 16, 15, 700);
      } else if (k.c === 3) {
        type('iPhone', 0, 14.6, 700);
        type('iPad', 16, 14.6, 700);
      } else {
        type(m.text, 7, m.text.length >= 6 ? 14.9 : 19.2, 680);
      }
    }
  } else if (k.r === 0 && k.c > 0 && k.c < 13) {
    type(k.base, -12, 18.3, 450);
    draw(functionIcon, 0, 13, 1.21, k.c);
  } else if (k.shift) {
    type(k.cap, -13, 21);
    type(k.shift, 14, 18.5);
  } else if (k.fp) {
    type('FP', -5, 20, 660);
    ink('#e55118');
    rect(-9, 12, 18, 3.5, 1.75, true);
  } else if (k.base === 'return') {
    ctx.lineWidth = 1.45;
    line(16, -15, 16, -7, -16, -7);
    line(-10, -13, -16, -7, -10, -1);
  } else if (k.cap === 'cmd') {
    draw(command, 0, -12, 1.23);
    for (let i = 0; i < 4; i++) rect((i % 2) * 7.5 - 7, Math.floor(i / 2) * 7.5 + 6, 6.15, 6.15, 0, true);
  } else if (k.cap === 'ctrl') {
    type('ctrl', -12, 18);
    ctx.lineWidth = 1.45;
    line(-6, 16, 0, 10, 6, 16);
  } else if (k.cap === 'alt') {
    type('alt', -12, 18);
    draw(option, 0, 13, 1.27);
  } else if (k.cap !== k.base) {
    type(k.cap, -11, 21, 510);
    ink('#af3e09');
    type(k.base, 11.5, 16.3, 700);
  } else if (!k.arrow && k.base !== 'Space') {
    if (k.accent) ink('#fff9ec');
    type(k.base, -8, k.base.length > 1 ? 18.3 : 21.3, k.accent ? 600 : 460);
  }
  if (k.homing) {
    // Tight contact shadow from the raised locating bar.
    ctx.save();
    ctx.shadowColor = 'rgba(15,9,1,.75)';
    ctx.shadowBlur = 4.2;
    ctx.shadowOffsetY = 5;
    ink(m.kind === 'emoji' ? '#8054ba' : k.accent ? '#a73006' : '#bab8b5');
    rect(-14.4, 22, 28.8, 5, 2.4, true);
    ctx.restore();
  }
  return canvasMap(surface, anisotropy);
}

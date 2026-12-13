import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { canvasMap } from './legends.js';

const tau = Math.PI * 2;
const up = new THREE.Vector3(0, 1, 0);

export function part(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
export function finish(color, roughness = 0.5, metalness = 0, options = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...options });
}

// Quarter arcs joined by tangential flats. The straight sections and the arcs
// share vertices across rings so the stepped sidewalls shade continuously.
function contour(w, d, r, segments) {
  const points = [];
  for (let i = 0; i < 4; i++) {
    const cx = (i === 0 || i === 3 ? 1 : -1) * (w / 2 - r);
    const cz = (i < 2 ? 1 : -1) * (d / 2 - r);
    for (let j = 0; j <= segments; j++) {
      const t = ((i + j / segments) * Math.PI) / 2;
      points.push([cx + Math.cos(t) * r, cz + Math.sin(t) * r]);
    }
  }
  return points;
}

function loft(rings, segments = 8, scaleU = 1) {
  const n = 4 * (segments + 1);
  const position = [],
    color = [],
    uv = [],
    index = [],
    normals = [];
  const surfaces = rings.map(([w, d, r, y]) =>
    contour(w, d, r, segments).map(([x, z]) => new THREE.Vector3(x, y, z)),
  );
  for (let i = 0; i < rings.length; i++) {
    const shade = rings[i][4] ?? 1;
    const ring = surfaces[i];
    for (let j = 0; j < n; j++) {
      const p = ring[j];
      position.push(p.x, p.y, p.z);
      uv.push(0.5 + p.x / scaleU, 0.5 - p.z);
      // Ambient occlusion on the skirt, particularly where the crown
      // shields the front ledge from the softbox behind the keyboard.
      const shadow =
        1 - Math.max(0, Math.min(1, (p.z - 0.14) * 3.2)) * Math.max(0, 1 - Math.abs(p.y - 0.191) * 10) * 0.73;
      color.push(shade * shadow, shade * shadow, shade * shadow);
      const a = i * n + j,
        b = i * n + ((j + 1) % n);
      const t = ((Math.floor(j / (segments + 1)) + (j % (segments + 1)) / segments) * Math.PI) / 2;
      const tangent = new THREE.Vector3(-Math.sin(t), 0, Math.cos(t));
      const prev = surfaces[Math.max(0, i - 1)][j],
        next = surfaces[Math.min(rings.length - 1, i + 1)][j];
      const slope = new THREE.Vector3()
        .subVectors(p, prev)
        .normalize()
        .add(new THREE.Vector3().subVectors(next, p).normalize());
      const normal = slope.cross(tangent).normalize();
      normals.push(...(i === rings.length - 1 ? up : normal).toArray());
      if (i < rings.length - 1) index.push(a, a + n, b, b, a + n, b + n);
      else index.push(a, rings.length * n, b);
    }
  }
  position.push(0, rings.at(-1)[3], 0);
  normals.push(0, 1, 0);
  color.push(1, 1, 1);
  uv.push(0.5, 0.5);
  const g = new THREE.BufferGeometry();
  for (const [name, arr, size] of [
    ['position', position, 3],
    ['normal', normals, 3],
    ['color', color, 3],
    ['uv', uv, 2],
  ]) {
    g.setAttribute(name, new THREE.Float32BufferAttribute(arr, size));
  }
  g.setIndex(index);
  return g;
}

// Side length, corner radius, height, ambient visibility. Wide keys keep the
// same corner profile as 1u caps. The last three rings form the shallow dish.
const profile = [
  [0.908, 0.06, 0.0, 0.18],
  [0.932, 0.071, 0.036, 0.36],
  [0.944, 0.076, 0.119, 0.46],
  [0.942, 0.077, 0.148, 0.54],
  [0.934, 0.077, 0.164, 0.65],
  [0.919, 0.081, 0.176, 0.91],
  [0.899, 0.088, 0.18, 0.95],
  [0.861, 0.101, 0.181, 0.79],
  [0.809, 0.138, 0.183, 0.53],
  [0.777, 0.163, 0.19, 0.41],
  [0.758, 0.177, 0.201, 0.52],
  [0.746, 0.18, 0.218, 0.65],
  [0.726, 0.186, 0.344, 0.85],
  [0.719, 0.188, 0.359, 0.97],
  [0.706, 0.187, 0.371, 1],
  [0.689, 0.185, 0.379, 1],
  [0.664, 0.181, 0.383, 1],
  [0.626, 0.177, 0.383, 1],
  [0.486, 0.152, 0.376, 1],
  [0.272, 0.109, 0.373, 1],
];
const keyGeometries = new Map();
export function keycap(width) {
  if (!keyGeometries.has(width)) {
    const rings = profile.map(([d, r, h, ao]) => [d + width - 1, d, r, h, ao]);
    keyGeometries.set(width, loft(rings, 8, width));
  }
  return keyGeometries.get(width);
}

export function homingBar(parent, color) {
  const mat = finish(color, 0.39);
  return part(parent, new RoundedBoxGeometry(0.294, 0.047, 0.061, 4, 0.023), mat, 0, 0.395, 0.244);
}

function rounded(shape, x, z, w, d, r) {
  // Shape space y points toward the back of the case.
  const y = -z;
  shape.moveTo(x - w / 2 + r, y - d / 2);
  shape.lineTo(x + w / 2 - r, y - d / 2);
  shape.absarc(x + w / 2 - r, y - d / 2 + r, r, -Math.PI / 2, 0);
  shape.lineTo(x + w / 2, y + d / 2 - r);
  shape.absarc(x + w / 2 - r, y + d / 2 - r, r, 0, Math.PI / 2);
  shape.lineTo(x - w / 2 + r, y + d / 2);
  shape.absarc(x - w / 2 + r, y + d / 2 - r, r, Math.PI / 2, Math.PI);
  shape.lineTo(x - w / 2, y - d / 2 + r);
  shape.absarc(x - w / 2 + r, y - d / 2 + r, r, Math.PI, 1.5 * Math.PI);
  return shape;
}

function extrusion(shape, height, bevel) {
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: height - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 12,
  });
  geom.rotateX(-Math.PI / 2);
  geom.translate(0, bevel, 0);
  return geom;
}
function block(w, d, r, h, b) {
  return extrusion(rounded(new THREE.Shape(), 0, 0, w - 2 * b, d - 2 * b, r - b), h, b);
}
function keyWell() {
  const path = new THREE.Path();
  // A single machined opening. The arrow cluster steps out below the LCD.
  path.moveTo(-7.93, -3.07);
  path.lineTo(7.93, -3.07);
  path.absarc(7.93, -2.93, 0.14, -Math.PI / 2, 0);
  path.lineTo(8.07, -2.06);
  path.absarc(7.93, -2.06, 0.14, 0, Math.PI / 2);
  path.lineTo(7.13, -1.92);
  path.absarc(7.13, -1.86, 0.06, -Math.PI / 2, -Math.PI, true);
  path.lineTo(7.07, 2.93);
  path.absarc(6.93, 2.93, 0.14, 0, Math.PI / 2);
  path.lineTo(-7.93, 3.07);
  path.absarc(-7.93, 2.93, 0.14, Math.PI / 2, Math.PI);
  path.lineTo(-8.07, -2.93);
  path.absarc(-7.93, -2.93, 0.14, Math.PI, 1.5 * Math.PI);
  return path;
}

// Soft occlusion baked into independent horizontal decals. Their falloff
// stays in model space at every orbit angle, without a visible floor edge.
function softRect(w, d, r, margin, passes, density = 90) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil((w + margin * 2) * density);
  canvas.height = Math.ceil((d + margin * 2) * density);
  const ctx = canvas.getContext('2d');
  ctx.translate(canvas.width / 2, canvas.height / 2);
  for (const [blur, dx, dz, alpha] of passes) {
    // Paint only the blurred shadow by shifting the solid path off-canvas.
    ctx.shadowColor = 'white';
    ctx.shadowBlur = blur * density;
    ctx.shadowOffsetX = canvas.width;
    ctx.shadowOffsetY = 0;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.roundRect(
      (dx - w / 2) * density - canvas.width,
      (dz - d / 2) * density,
      w * density,
      d * density,
      r * density,
    );
    ctx.fill();
  }
  const map = new THREE.CanvasTexture(canvas);
  const geometry = new THREE.PlaneGeometry(w + margin * 2, d + margin * 2);
  geometry.rotateX(-Math.PI / 2);
  return { map, geometry };
}
function decal(parent, shape, color, x, y, z, opacity = 1, additive = false) {
  return part(
    parent,
    shape.geometry,
    new THREE.MeshBasicMaterial({
      map: shape.map,
      transparent: true,
      color,
      opacity,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    }),
    x,
    y,
    z,
  );
}
const halos = new Map();
export function backlight(parent, k) {
  if (!halos.has(k.width))
    halos.set(
      k.width,
      softRect(
        k.width - 0.06,
        0.94,
        0.13,
        0.25,
        [
          [0.13, 0, 0, 0.95],
          [0.26, 0, 0, 0.47],
        ],
        96,
      ),
    );
  return decal(parent, halos.get(k.width), 0xffbd63, k.x, 0.495, k.z, 0, true);
}

// Fine random brushing in the aluminum. Use a constant sequence so that
// the surface is unchanged when switching between screenshots or views.
function grain() {
  let seed = 1057;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const data = ctx.createImageData(512, 512);
  for (let i = 0; i < data.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const v = 142 + (seed >>> 24) * 0.389;
    data.data.set([v, v, v, 255], i);
  }
  ctx.putImageData(data, 0, 0);
  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(0.23, 0.36);
  return map;
}

export function chassis(scene) {
  const metal = finish(0x8c8b8b, 0.505, 0.72, { map: grain() });
  const dark = finish(0x171617, 0.83, 0.3);
  const lower = finish(0x5f5e5d, 0.44, 0.55);
  const shell = new THREE.Group();
  scene.add(shell);
  part(shell, block(16.36, 6.36, 0.32, 0.195, 0.065), lower, 0, 0.05);
  part(shell, block(16.42, 6.43, 0.32, 0.045, 0.009), dark, 0, 0.222);
  part(shell, block(16.33, 6.32, 0.29, 0.238, 0.016), dark, 0, 0.241);
  const face = rounded(new THREE.Shape(), 0, 0, 16.428, 6.428, 0.295);
  face.holes.push(keyWell());
  face.holes.push(rounded(new THREE.Path(), 7.6, 0.37, 1.058, 3.054, 0.332));
  part(shell, extrusion(face, 0.388, 0.036), metal, 0, 0.259);
  // Power slider and recessed connector on the back rail.
  part(shell, new RoundedBoxGeometry(0.41, 0.165, 0.045, 4, 0.02), dark, -7.04, 0.459, -3.239);
  part(shell, new RoundedBoxGeometry(0.235, 0.125, 0.157, 4, 0.019), finish(0xf5611c), -7.11, 0.47, -3.294);
  part(shell, new RoundedBoxGeometry(0.515, 0.19, 0.037, 5, 0.018), dark, -6.27, 0.456, -3.247);
  part(shell, new RoundedBoxGeometry(0.336, 0.034, 0.046, 3, 0.015), lower, -6.27, 0.456, -3.251);
  for (const x of [-7.4, 7.4])
    for (const z of [-2.7, 2.7]) {
      part(shell, block(1.05, 0.51, 0.22, 0.07, 0.023), dark, x, 0.003, z);
    }
  const shadow = softRect(16.23, 6.25, 0.33, 3, [
    [0.115, 0.003, 0.085, 0.68],
    [0.28, 0.025, 0.19, 0.58],
    [0.62, 0.058, 0.39, 0.45],
    [1.16, 0.108, 0.62, 0.34],
    [1.94, 0.18, 0.63, 0.1],
  ]);
  decal(scene, shadow, 0x231e19, 0, -0.002, 0, 0.96);
  return shell;
}

function machining() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const pixels = ctx.createImageData(512, 512);
  for (let i = 0; i < 512 * 512; i++) {
    const x = (i % 512) - 256,
      y = (i >> 9) - 256,
      a = Math.atan2(y, x);
    const r = Math.hypot(x, y);
    const spec =
      Math.pow(Math.abs(Math.cos(a * 3 + 0.3)), 8) * 14 + Math.pow(Math.abs(Math.cos(a - 1.6)), 9) * 15;
    const v = 15 + spec + Math.cos(r * 2.9) * 5 + Math.sin(r * 0.37) * 2;
    pixels.data.set([v, v * 0.99, v * 0.98, 255], 4 * i);
  }
  ctx.putImageData(pixels, 0, 0);
  return canvasMap(canvas);
}

export function dial(parent, i) {
  const x = 7.6,
    z = -2.565 + i * 0.77;
  decal(
    parent,
    softRect(
      0.59,
      0.59,
      0.292,
      0.54,
      [
        [0.115, 0, 0.032, 0.88],
        [0.31, 0.04, 0.14, 0.8],
      ],
      160,
    ),
    0x11100f,
    x,
    0.65,
    z,
  );
  const steel = finish(0xc9c8c6, 0.255, 0.79, { flatShading: true });
  const black = finish(0x191819, 0.37, 0.53);
  part(parent, new THREE.CylinderGeometry(0.272, 0.278, 0.055, 64), black, x, 0.667, z);
  const body = new THREE.Group();
  body.position.set(x, 0.687, z);
  parent.add(body);
  const points = new THREE.Shape();
  for (let j = 0; j <= 64; j++) {
    const a = (j / 64) * tau,
      r = j % 2 ? 0.285 : 0.319;
    if (j === 0) points.moveTo(r, 0);
    else points.lineTo(r * Math.cos(a), r * Math.sin(a));
  }
  part(body, extrusion(points, 0.263, 0.004), steel);
  part(body, new THREE.CylinderGeometry(0.29, 0.29, 0.025, 96), black, 0, 0.265);
  const face = new THREE.CircleGeometry(0.286, 96);
  face.rotateX(-Math.PI / 2);
  part(body, face, new THREE.MeshBasicMaterial({ map: machining() }), 0, 0.279);
  return body;
}

export function display(parent) {
  const x = 7.6,
    z = 0.37;
  const bezel = part(
    parent,
    block(0.992, 2.987, 0.304, 0.194, 0.024),
    finish(0x101010, 0.19, 0.28),
    x,
    0.478,
    z,
  );
  part(parent, block(0.964, 2.943, 0.291, 0.03, 0.013), finish(0x080808, 0.17, 0.1), x, 0.654, z);
  const shape = rounded(new THREE.Shape(), 0, 0, 0.913, 2.83, 0.255);
  const screen = new THREE.ShapeGeometry(shape, 16);
  const pos = screen.attributes.position,
    uv = screen.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / 0.913 + 0.5, pos.getY(i) / 2.83 + 0.5);
  screen.rotateX(-Math.PI / 2);
  const lcd = part(parent, screen, new THREE.MeshBasicMaterial(), x, 0.685, z);
  return { lcd, bezel };
}

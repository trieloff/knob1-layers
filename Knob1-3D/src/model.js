import * as THREE from 'three';
import { keys, mapping } from './layout.js';
import { part, finish, chassis, dial, display, keycap, homingBar, backlight } from './geometry.js';
import { legend } from './legends.js';

const rad = Math.PI / 180;
const white = new THREE.Color(0xd8d8d8);
const dim = new THREE.Color(0xaaa9a7);
const off = new THREE.Color(0);
const orange = new THREE.Color(0xea4b12);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function studio(scene) {
  // Panoramic studio with a large white key, two strip reflectors and
  // a darker floor. Three prefilters this HDR map for the metal finishes.
  const w = 256,
    h = 128;
  const pixels = new Float32Array(w * h * 4);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const a = ((i + 0.5) / w - 0.5) * Math.PI * 2,
        b = ((j + 0.5) / h - 0.5) * Math.PI;
      const x = Math.cos(a) * Math.cos(b),
        y = Math.sin(b),
        z = Math.sin(a) * Math.cos(b);
      let v = 0.12 + 0.09 * y;
      if (y > 0.4 && z < -0.35 && x < 0.3) v += 1.75;
      if (x > 0.76 && y > 0.1 && Math.abs(z) < 0.42) v += 2.9;
      if (x < -0.76 && y > 0.12 && Math.abs(z) < 0.18) v += 3.8;
      if (y > 0.2 && y < 0.31 && z > 0.5) v += 1.55;
      pixels.set([v * 1.012, v, v * 0.99, 1], (j * w + i) * 4);
    }
  const env = new THREE.DataTexture(pixels, w, h, THREE.RGBAFormat, THREE.FloatType);
  env.mapping = THREE.EquirectangularReflectionMapping;
  env.needsUpdate = true;
  scene.environment = env;
  scene.environmentIntensity = 0.48;
  scene.add(new THREE.HemisphereLight(0xfffefe, 0xe8e5e3, 0.59));
  const main = new THREE.DirectionalLight(0xfffdfa, 1.94);
  main.position.set(-3.2, 8, -6.3);
  scene.add(main);
  const rim = new THREE.DirectionalLight(0xf3f6ff, 0.34);
  rim.position.set(6, 4, -3);
  scene.add(rim);
}

// Preserve the fine strokes of the laser legends at oblique angles. Emission
// is attenuated by the same ink and skirt occlusion as the base material.
function keyShader(shader) {
  shader.fragmentShader = shader.fragmentShader
    .replace(
      '#include <map_fragment>',
      `
      vec4 printColor=texture2D(map, vMapUv, -0.75);
      diffuseColor*=printColor;
    `,
    )
    .replace(
      '#include <emissivemap_fragment>',
      `
      totalEmissiveRadiance*=printColor.rgb*vColor.rgb;
    `,
    )
    .replace(
      '#include <colorspace_fragment>',
      `
      #include <colorspace_fragment>
      float stipple=fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      gl_FragColor.rgb+=.019*(stipple-.5);
    `,
    );
}

export class Keyboard {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera();
  ray = new THREE.Raycaster();
  pointer = new THREE.Vector2();
  items = [];
  pickable = [];
  layer = 'base';
  screenMaps = {};
  knobs = [];
  invalidate = () => {
    if (!this.pending) this.pending = requestAnimationFrame(this.frame);
  };
  constructor(canvas, onFrame) {
    this.canvas = canvas;
    this.onFrame = onFrame;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(0, 0);
    this.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    studio(this.scene);
    this.shell = chassis(this.scene);
    this.shell.children.forEach((mesh) => {
      if (!mesh.material.transparent) this.pickable.push(mesh);
    });
    for (const k of keys) {
      const maps = { base: legend(k, 'base', this.anisotropy) };
      const mat = finish(white, 0.55, 0, { map: maps.base, vertexColors: true, emissiveIntensity: 0 });
      mat.onBeforeCompile = keyShader;
      const mesh = part(this.scene, keycap(k.width), mat, k.x, 0.517, k.z);
      const item = {
        type: 'key',
        k,
        mesh,
        maps,
        mat,
        light: backlight(this.scene, k),
        mapped: mapping(k, 'base'),
        color: mat.color.clone(),
        emission: off.clone(),
        raise: 0,
      };
      mesh.userData.item = item;
      this.pickable.push(mesh);
      if (k.homing) item.bump = homingBar(mesh, k.accent ? 0xff681e : 0xf9f8f2);
      item.light.visible = false;
      this.items.push(item);
    }
    for (let i = 0; i < 2; i++) {
      const mesh = dial(this.scene, i);
      const item = { type: 'dial', i, mesh, angle: 0 };
      mesh.children.forEach((child) => {
        child.userData.item = item;
        this.pickable.push(child);
      });
      this.knobs.push(item);
    }
    this.screen = display(this.scene);
    const item = { type: 'screen', mesh: this.screen.lcd };
    for (const mesh of Object.values(this.screen)) {
      mesh.userData.item = item;
      this.pickable.push(mesh);
    }
    this.view = { ...this.home() };
    this.goal = { ...this.view };
    this.resize();
    this.setLayer('base');
  }
  home() {
    // A diagonal product view leaves room to inspect the controls on tall phones.
    const phone = this.canvas.clientWidth < 700 && this.canvas.clientHeight > this.canvas.clientWidth * 1.35;
    return { yaw: phone ? -39 * rad : 0, tilt: (phone ? 24 : 21) * rad, zoom: 1, panX: 0, panY: 0 };
  }
  reset(top = false) {
    // Use the nearest equivalent angle, even after several full orbits.
    this.view.yaw = Math.atan2(Math.sin(this.view.yaw), Math.cos(this.view.yaw));
    this.goal = this.home();
    if (top) {
      this.goal.tilt = 0;
      this.goal.yaw = 0;
    }
    this.invalidate();
  }
  resize() {
    if (this.width && this.height) {
      const wasPhone = this.width < 700 && this.height > this.width * 1.35;
      const isPhone =
        this.canvas.clientWidth < 700 && this.canvas.clientHeight > this.canvas.clientWidth * 1.35;
      if (wasPhone !== isPhone && this.goal.zoom === 1 && this.goal.tilt > 0) this.goal = this.home();
    }
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    if (!this.width || !this.height) return;
    this.renderer.setPixelRatio(
      Math.min(2.5, Math.max(2, window.devicePixelRatio), Math.sqrt(7400000 / (this.width * this.height))),
    );
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    this.invalidate();
  }
  updateCamera() {
    const { yaw, tilt, zoom, panX, panY } = this.view;
    const compact = this.width < 650,
      landscape = this.height <= 660 && this.width > this.height;
    const distance = 48 / Math.max(0.02, Math.min(1, tilt / (21 * rad)));
    const camera = this.camera;
    camera.rotation.set(tilt - Math.PI / 2, yaw, 0, 'YXZ');
    // Project the eight corners of the case. During an orbit, keep the full
    // object between the toolbars until the user deliberately zooms in.
    const inverse = camera.quaternion.clone().invert();
    const corner = new THREE.Vector3();
    let halfW = 0,
      halfH = 0;
    for (const x of [-8.23, 8.23])
      for (const y of [-0.54, 0.4])
        for (const z of [-3.23, 3.23]) {
          corner.set(x, y, z).applyQuaternion(inverse);
          const perspective = distance / (distance - corner.z);
          halfW = Math.max(halfW, Math.abs(corner.x) * perspective);
          halfH = Math.max(halfH, Math.abs(corner.y) * perspective);
        }
    const w = this.width,
      h = this.height;
    const margin = landscape ? Math.min(h * 0.195, 77) : Math.min(h * 0.225, 142 + h * 0.018);
    const usableWidth = w * (compact ? 0.946 : 0.848);
    const usableHeight = h - 2 * margin;
    // Keep scale steady around the default view and never enlarge on edge-on views.
    const scale = Math.min(
      usableWidth / 16.96,
      (w * (compact ? 0.936 : 0.918)) / (2 * halfW),
      usableHeight / Math.max(6.56, 2 * halfH),
    );
    camera.fov = (2 * Math.atan(this.height / (2 * distance * scale * zoom))) / rad;
    camera.near = distance - 16;
    camera.far = distance + 16;
    camera.updateProjectionMatrix();
    camera.position
      .set(
        (-panX * this.width) / (scale * zoom),
        (panY * this.height + (landscape ? 0 : compact ? 0 : -this.height * 0.004)) / (scale * zoom),
        distance,
      )
      .applyQuaternion(camera.quaternion);
    camera.position.y += 0.56;
    camera.updateMatrixWorld();
    this.scale = scale * zoom;
  }
  pick(x, y) {
    this.pointer.set((x / this.width) * 2 - 1, 1 - (y / this.height) * 2);
    this.ray.setFromCamera(this.pointer, this.camera);
    const hit = this.ray.intersectObjects(this.pickable, false)[0];
    return hit?.object.userData.item || null;
  }
  project(item) {
    const point = item.mesh.position.clone();
    if (item.type === 'key') point.y += 0.38;
    if (item.type === 'dial') point.y += 0.29;
    point.project(this.camera);
    return { x: ((1 + point.x) * this.width) / 2, y: ((1 - point.y) * this.height) / 2 };
  }
  setImage(layer, image) {
    const texture = new THREE.Texture(image);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.anisotropy = this.anisotropy;
    texture.needsUpdate = true;
    this.screenMaps[layer]?.dispose();
    this.screenMaps[layer] = texture;
    if (layer === this.layer) this.showDisplay();
  }
  liveDisplay(canvas) {
    if (!canvas) {
      this.screenMaps.live?.dispose();
      delete this.screenMaps.live;
    } else if (!this.screenMaps.live) this.setImage('live', canvas);
    else this.screenMaps.live.needsUpdate = true;
  }
  showDisplay() {
    const mat = this.screen.lcd.material;
    mat.map = this.screenMaps.live || this.screenMaps[this.layer] || null;
    mat.color.setHex(mat.map ? 0xffffff : 0x080808);
    mat.needsUpdate = true;
    this.invalidate();
  }
  setLayer(layer, lights) {
    this.layer = layer;
    const now = performance.now();
    for (const item of this.items) {
      const { k, maps } = item;
      const next = mapping(k, layer);
      const changed = item.mapped.kind !== next.kind;
      item.mapped = next;
      const active = lights ? lights.includes(k.r * 14 + k.c) : next.lit;
      // The map flips at the low point of a short travel, then rises in a wave.
      if (changed) {
        const name = next.kind === 'base' ? 'base' : layer;
        maps[name] ||= legend(k, layer, this.anisotropy);
        item.swap = maps[name];
        item.start = now + (k.r * 12 + k.c * 8);
        item.from = item.mesh.position.y - 0.517;
      }
      item.raise = active ? 0.132 : 0;
      item.color.copy(layer === 'base' || active ? white : dim);
      if (k.accent && (layer === 'base' || active)) item.color.set(0xffffff);
      item.emission.copy(off);
      if (active && layer === 'emoji') {
        item.color.set(0xeceaf2);
        item.emission.set(0xdac6ff);
        item.light.material.color.set(0xab63ff);
      } else if (active) {
        const operator = k.pad && k.c > 8 && layer === 'num';
        const five = k.pad === '5' && layer === 'num';
        item.color.set(five ? 0xa2f9ce : operator ? 0xffc054 : k.arrow ? 0xfff6f0 : 0xe6e5e3);
        item.emission.set(five ? 0x55c795 : operator ? 0xefaa39 : k.arrow ? 0xffdec6 : 0xfff8ea);
        item.light.material.color.set(five ? 0x5dffc5 : operator ? 0xff9a22 : 0xffca72);
      }
    }
    this.showDisplay();
  }
  press(item) {
    if (item?.type === 'key') item.pressUntil = performance.now() + 128;
    this.invalidate();
  }
  frame = (time) => {
    this.pending = 0;
    const dt = Math.max(0.001, Math.min(0.064, (time - (this.lastTime || time - 17)) * 0.001));
    this.lastTime = time;
    const snap = reduced.matches;
    const smooth = snap ? 1 : 1 - Math.exp(-dt * 17);
    let moving = false;
    for (const prop of Object.keys(this.view)) {
      const delta = this.goal[prop] - this.view[prop];
      if (!snap && Math.abs(delta) > 0.00008) {
        this.view[prop] += delta * smooth;
        moving = true;
      } else this.view[prop] = this.goal[prop];
    }
    for (const { mesh, angle } of this.knobs) {
      if (!snap && Math.abs(mesh.rotation.y - angle) > 0.0005) {
        mesh.rotation.y += (angle - mesh.rotation.y) * smooth;
        moving = true;
      } else mesh.rotation.y = angle;
    }
    for (const item of this.items) {
      const { k, mesh, mat, light } = item;
      let lift = item.raise;
      if (item.start !== undefined) {
        const t = snap ? 1 : Math.max(0, (time - item.start) / 380);
        const low = -0.074;
        if (t >= 0.24 && item.swap) {
          mat.map = item.swap;
          item.swap = null;
        }
        if (t < 0.24) {
          lift = THREE.MathUtils.lerp(item.from, low, 1 - Math.cos(((t / 0.24) * Math.PI) / 2));
        } else if (t < 1) {
          const u = (t - 0.24) / 0.76;
          lift = item.raise + (low - item.raise) * Math.cos(u * Math.PI * 1.65) * (1 - u) ** 1.85;
        }
        if (t < 1) moving = true;
        else item.start = undefined;
      }
      const pressed = this.down === item || time < item.pressUntil;
      if (time < item.pressUntil) moving = true;
      const held = k.fp === this.layer;
      const hover = this.over === item && !pressed;
      const offset = pressed ? -0.09 : held ? -0.051 : lift + (hover ? 0.045 : 0);
      const target = 0.517 + offset;
      if (!snap && Math.abs(target - mesh.position.y) > 0.0006) {
        mesh.position.y += (target - mesh.position.y) * (1 - Math.exp(-dt * 35));
        moving = true;
      } else mesh.position.y = target;
      const factor = snap ? 1 : 1 - Math.exp(-dt * 18);
      const brightness = item.mapped.lit ? 0.185 : 0;
      if (Math.abs(mat.emissiveIntensity - brightness) > 0.001) moving = true;
      mat.emissiveIntensity += (brightness - mat.emissiveIntensity) * factor;
      mat.emissive.copy(item.emission);
      if (
        Math.abs(mat.color.r - item.color.r) +
          Math.abs(mat.color.g - item.color.g) +
          Math.abs(mat.color.b - item.color.b) >
        0.002
      )
        moving = true;
      mat.color.lerp(item.color, factor);
      if (item.bump) item.bump.material.color.copy(mat.color).multiplyScalar(1.11);
      if (k.base === '↑' && this.layer !== 'emoji') item.bump.material.color.multiply(orange);
      light.material.opacity = mat.emissiveIntensity * 4.82;
      light.visible = light.material.opacity > 0.005;
    }
    this.updateCamera();
    this.renderer.render(this.scene, this.camera);
    this.onFrame?.();
    if (moving) this.invalidate();
  };
}

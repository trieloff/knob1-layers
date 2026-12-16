import { chromium } from 'playwright-core';
import { PNG } from 'pngjs';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { serve } from '../serve.mjs';

const temp = await mkdtemp(resolve('.browser-'));
process.env.TMPDIR = temp;
const server = await serve();
const site = 'http://127.0.0.1:' + server.address().port + '/';
const offline = pathToFileURL(resolve('Knob1-offline.html')).href;
const shots = process.env.SCREENSHOT_DIR || 'screenshots';
await mkdir(shots, { recursive: true });
const errors = [];
let browser;

async function session({ mobile = false, localFile = false, width = 1440, height = 900, dpr = 1 } = {}) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: dpr,
    hasTouch: mobile,
    isMobile: mobile,
  });
  page.setDefaultTimeout(7500);
  await page.addInitScript(() => {
    window.edges = [];
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (time, offset, length) {
      const slice = this.buffer.getChannelData(0).slice(Math.round(offset * 24000),
        Math.round((offset + length) * 24000));
      window.edges.push([Math.round(offset / length), Math.max(...slice), this.context.state]);
      return start.apply(this, arguments);
    };
  });
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('request', (req) => {
    const url = req.url();
    if (!url.startsWith('data:') && (localFile ? url !== offline : !url.startsWith(site)))
      errors.push('Unexpected request ' + url);
  });
  // Exercise the lightweight viewer separately from the default boot in firmware.mjs.
  await page.goto((localFile ? offline : site) + '#preview');
  assert.equal(await page.locator('#firmware').getAttribute('aria-pressed'), 'false');
  await page.locator('#loading').waitFor({ state: 'hidden', timeout: 15000 });
  await page.waitForFunction(() => document.querySelector('#preview').naturalHeight === 310);
  return page;
}

const snap = async (page, name) =>
  PNG.sync.read(await page.screenshot({ path: resolve(shots, name + '.png') }));
const settle = async (page) => page.waitForTimeout(770);
const layer = async (page, expected) => {
  assert.equal(await page.locator('#model').getAttribute('data-layer'), expected);
  assert.equal(await page.locator('.layers [aria-pressed=true]').getAttribute('data-layer'), expected);
  await page.waitForFunction(() => document.querySelector('#preview').naturalWidth === 100);
  assert.equal(
    await page.locator('#preview').getAttribute('alt'),
    { base: 'Dvorak', num: 'Numpad', mouse: 'Mouse', emoji: 'Emoji' }[expected] + ' display preview',
  );
};
const pixel = (png, x, y) => Array.from(png.data.slice(4 * (y * png.width + x), 4 * (y * png.width + x) + 3));
const patch = (png, x, y) => {
  const sums = [0, 0, 0];
  for (let i = x - 3; i <= x + 3; i++)
    for (let j = y - 3; j <= y + 3; j++) {
      pixel(png, i, j).forEach((value, k) => (sums[k] += value));
    }
  return sums.map((n) => n / 49);
};
const inspect = async (page, x, y, expectation) => {
  await page.mouse.click(x, y);
  const el = page.locator('#tip');
  await el.waitFor({ state: 'visible' });
  assert.match(await el.innerText(), expectation);
};
const left = [242, 610],
  right = [1032, 610];
async function projectLinks(page) {
  const nav = page.getByRole('navigation', { name: 'Project links' });
  for (const [label, url] of [
    ['Work Louder', 'https://www.worklouder.cc/knob1'],
    ['bb', 'https://getbb.app/'],
    ['BetterTouchTool', 'https://folivora.ai/'],
    ['GitHub', 'https://github.com/trieloff/knob1-layers'],
  ]) {
    const link = nav.getByRole('link', { name: label, exact: true });
    assert.equal(await link.getAttribute('href'), url);
    assert.equal(await link.getAttribute('target'), '_blank');
    assert.equal(await link.getAttribute('rel'), 'noopener');
    await link.click({ trial: true });
    assert.ok(await link.evaluate((a) => {
      const r = a.getBoundingClientRect();
      return [...document.querySelectorAll('.actions button')].every((btn) => {
        const b = btn.getBoundingClientRect();
        return !b.width || r.right <= b.left || r.left >= b.right || r.bottom <= b.top || r.top >= b.bottom;
      });
    }), label + ' must clear the viewer controls');
  }
}
async function installation(page, screenshot) {
  await page.locator('#install').click();
  await page.locator('#install-guide').waitFor({state:'visible'});
  assert.equal(await page.locator('#install-title').innerText(), 'Install Layers');
  assert.equal(await page.locator('#install-guide a[href$="/bb-plugin-knobstatus"]').count(), 1);
  assert.equal(await page.locator('#install-guide a[href$="/charge.py"]').count(), 1);
  assert.equal(await page.locator('#install-guide a[href$="#5-charge-from-a-mac"]').count(), 1);
  await snap(page, screenshot);
  const [download] = await Promise.all([
    page.waitForEvent('download'), page.locator('.download').click(),
  ]);
  assert.equal(download.suggestedFilename(), 'Knob1-Layers.bttpreset');
  const actual = await readFile(await download.path());
  assert.deepEqual(actual, await readFile('../Knob1/emoji/Knob1-Layers.bttpreset'));
  const triggers = JSON.parse(actual).BTTPresetContent[0].BTTTriggers;
  assert.equal(triggers.length, 13);
  assert.ok(triggers.every((x) => x.BTTActionsToExecute.length===1 &&
    x.BTTActionsToExecute[0].BTTPredefinedActionType===118));
  await page.locator('#install-close').click();
  assert.ok(!(await page.locator('#install-guide').isVisible()));
}
async function desktop() {
  const page = await session();
  await projectLinks(page);
  const click = (point) => page.mouse.click(...point);
  await layer(page, 'base');
  const first = await snap(page, 'Knob1');
  assert.match(await page.title(), /Knob.1 Layers/);
  await page.mouse.click(538,469);
  const edges = await page.evaluate(() => window.edges);
  assert.equal(edges.length, 2);
  assert.equal(edges[0][0]%2,0);
  assert.equal(edges[1][0],edges[0][0]+1);
  assert.ok(edges.every(([,peak])=>peak>0.04 && peak<1));
  await page.locator('#sound').click();
  await page.mouse.click(756,469);
  assert.equal(await page.evaluate(()=>window.edges.length),2);
  await page.locator('#sound').click();
  await page.locator('#sound').hover();
  await page.waitForTimeout(200);
  assert.ok(await page.locator('#sound').evaluate((node) => {
    const style = getComputedStyle(node);
    return style.backgroundColor !== style.color && style.backgroundColor !== 'rgb(255, 255, 255)';
  }), 'active speaker remains visible on hover');
  await page.mouse.click(756,469);
  assert.equal(await page.evaluate(()=>window.edges.length),6);
  await installation(page,'Install');
  console.log('Chrome · sound edges, mute, guide and 13-rule preset');
  assert.ok(pixel(first, 177, 273)[0] - pixel(first, 177, 273)[1] > 70, 'orange Escape');
  for (const [x, y, text] of [
    [538, 469, /F cap\s+→\s+U[\s\S]+Left Shift[\s\S]+ü/],
    [756, 469, /J cap\s+→\s+H[\s\S]+Right Shift/],
    [666, 405, /U cap\s+→\s+F/],
    [482, 540, /H cap\s+→\s+J/],
    [180, 339, /Double-tap grave for ⸺[\s\S]+Shift \+ grave for ~/],
    [320, 405, /«/],
    [390, 405, /»/],
    [462, 405, /…/],
    [1045, 469, /—/],
  ])
    await inspect(page, x, y, text);
  console.log('Chrome · physical cap hit tests and punctuation');
  await click(left);
  await layer(page, 'num');
  await page.mouse.move(70, 170);
  await settle(page);
  const num = await snap(page, 'Numpad');
  const [red, green] = patch(num, 741, 458);
  assert.ok(green - red > 25, 'green five on J');
  assert.ok(patch(num, 876, 386)[0] - patch(num, 876, 386)[2] > 75, 'amber operators');
  await inspect(page, 756, 469, /Numpad\s+5[\s\S]+Right homing bump/);
  await inspect(page, 918, 269, /Pair device/);
  await click(left);
  await layer(page, 'base');
  await click(right);
  await layer(page, 'mouse');
  await page.mouse.move(70, 170);
  await settle(page);
  const mouse = await snap(page, 'Mouse');
  assert.ok(patch(mouse, 320, 549)[0] > patch(mouse, 393, 462)[0] + 35, 'left button illuminated');
  for (const [x, y, text] of [
    [292, 265, /Mac/],
    [363, 265, /Vision Pro/],
    [432, 265, /iPhone \/ iPad/],
    [850, 265, /Charging/],
    [923, 265, /Pair/],
    [990, 265, /Reconnect/],
    [1060, 265, /USB/],
    [332, 540, /Left click/],
    [402, 540, /Right click/],
    [1200, 534, /Move up/],
    [1194, 604, /Move down/],
  ]) {
    await inspect(page, x, y, text);
  }
  await page.mouse.move(...left);
  await page.mouse.down();
  await page.waitForFunction(() => document.querySelector('canvas').dataset.layer === 'num');
  await page.mouse.up();
  await layer(page, 'mouse');
  await click(right);
  await layer(page, 'base');
  console.log('Chrome · FP taps, hold, release, illumination and device slots');

  // B is immediately left of M, not the physical QWERTY B position.
  await inspect(page, 701, 540, /Double-tap for Emoji[\s\S]+Control \+ Command \+ Space/);
  await layer(page, 'base');
  await page.mouse.click(628, 539);
  await page.mouse.dblclick(701, 540);
  await layer(page, 'emoji');
  await page.mouse.move(70, 170);
  await settle(page);
  const emoji = await snap(page, 'Emoji');
  const positions = [
    [320, 465, '😉'],
    [393, 465, '🚀'],
    [465, 465, '😀'],
    [538, 465, '👍'],
    [756, 465, '🙏'],
    [828, 465, '👀'],
    [901, 465, '✅'],
    [973, 465, '🧵'],
    [1128, 606, '👈'],
    [1198, 535, '👆'],
    [1203, 606, '👇'],
    [1274, 606, '👉'],
  ];
  for (const [x, y, glyph] of positions) {
    const [r, g, b] = patch(emoji, x - 19, y + 6);
    assert.ok(b - g > 40 && b > r, 'violet ' + glyph + ' at ' + x + ',' + y);
    await inspect(page, x, y, new RegExp(glyph));
    await layer(page, 'emoji');
  }
  await inspect(page, 320, 465, /😉/);
  await layer(page, 'emoji');
  await click(left);
  await layer(page, 'base');
  await page.locator('.layers [data-layer=emoji]').click();
  await layer(page, 'emoji');
  await click(right);
  await layer(page, 'base');
  await page.keyboard.press('4');
  await layer(page, 'emoji');
  await click([658, 609]);
  await layer(page, 'base');
  await page.locator('#guide').click();
  await page.locator('#guide-tabs [data-layer=emoji]').click();
  assert.equal(await page.locator('#emoji-map span').count(), 12);
  assert.match(await page.locator('#emoji-map').textContent(), /A😉.*S🧵/);
  assert.match(await page.locator('[data-page=emoji]').innerText(), /Control \+ Command \+ Space/);
  await page.locator('#close').click();
  await page.mouse.click(701, 540);
  await layer(page, 'base');
  console.log(
    'Chrome · Emoji double click, 12 violet positions, repeated key hits, guide and consumed exits',
  );
  await inspect(page, 1268, 266, /Volume[\s\S]+50%/);
  await inspect(page, 1253, 316, /Undo \/ Redo[\s\S]+Undo/);
  await page.mouse.move(1260, 317);
  await page.mouse.down();
  await page.mouse.move(1280, 317);
  await page.mouse.up();
  assert.match(await page.locator('#tip').innerText(), /Redo ·/);
  await page.mouse.click(1260, 451);
  await page.locator('#guidebook').waitFor({ state: 'visible' });
  await page.locator('#guide-tabs [data-layer=mouse]').click();
  await layer(page, 'mouse');
  await page.keyboard.press('Escape');
  await page.locator('#guidebook').waitFor({ state: 'hidden' });
  await page.locator('#reset').click();
  await layer(page, 'base');
  await page.locator('#top').click();
  await settle(page);
  assert.equal(await page.locator('#top').getAttribute('aria-label'), '3D view');
  const top = await snap(page, 'Top');
  assert.ok(pixel(top, 187, 224)[0] < 155);
  await page.keyboard.press('r');
  await settle(page);
  await page.mouse.move(760, 476);
  await page.mouse.down();
  await page.mouse.move(660, 393, { steps: 5 });
  await page.mouse.up();
  await page.mouse.move(32, 171);
  await settle(page);
  const orbit = await snap(page, 'Orbit');
  assert.ok(pixel(orbit, 200, 270)[0] > 200);
  await page.locator('#reset').click();
  await settle(page);
  await page.mouse.move(720, 456);
  await page.mouse.wheel(0, -230);
  await settle(page);
  const enlarged = PNG.sync.read(await page.screenshot());
  assert.ok(pixel(enlarged, 90, 410)[0] < 230, 'wheel zoom changes the board footprint');
  await page.locator('#out').click();
  await page.locator('#reset').click();
  await settle(page);
  await click(left);
  await layer(page, 'num');
  await page.locator('#reset').click();
  await layer(page, 'base');
  await page.close();
  console.log('Chrome · dial click and drag, screen, guide, top view, orbit, zoom and reset');
}
async function phone() {
  const page = await session({ mobile: true, width: 390, height: 844, dpr: 2 });
  await projectLinks(page);
  await snap(page, 'Phone');
  await installation(page,'Phone-Install');
  await page.touchscreen.tap(118, 540);
  await layer(page, 'num');
  await page.touchscreen.tap(297, 406);
  await layer(page, 'mouse');
  await page.touchscreen.tap(297, 406);
  await layer(page, 'base');
  await page.touchscreen.tap(211, 445);
  await page.touchscreen.tap(211, 445);
  await layer(page, 'emoji');
  await settle(page);
  await snap(page, 'Phone-Emoji');
  await page.touchscreen.tap(210, 420);
  await layer(page, 'emoji');
  assert.match(await page.locator('#tip').innerText(), /🙏/);
  await page.touchscreen.tap(297, 406);
  await layer(page, 'base');
  await page.locator('.layers [data-layer=emoji]').tap();
  await layer(page, 'emoji');
  await page.locator('#mobile-guide').tap();
  await page.locator('#guidebook').waitFor({ state: 'visible' });
  await page.locator('#close').tap();
  await page.touchscreen.tap(118, 540);
  await layer(page, 'base');
  await page.locator('#top').tap();
  await settle(page);
  await page.locator('.layers [data-layer=num]').tap();
  await layer(page, 'num');
  await page.locator('#reset').tap();
  await page.setViewportSize({ width: 844, height: 390 });
  await settle(page);
  await projectLinks(page);
  await page.locator('.layers [data-layer=mouse]').tap();
  await layer(page, 'mouse');
  await page.close();
  console.log('Mobile Chrome emulation · touch targets, FP keys, guide, portrait and landscape');
}
async function file() {
  const page = await session({ localFile: true });
  await projectLinks(page);
  await page.mouse.click(...right);
  await layer(page, 'mouse');
  await page.mouse.click(...left);
  await layer(page, 'num');
  await page.mouse.click(...left);
  await layer(page, 'mouse');
  await page.keyboard.press('1');
  await layer(page, 'base');
  await page.mouse.dblclick(701, 540);
  await layer(page, 'emoji');
  await inspect(page, 973, 465, /🧵/);
  await installation(page,'Offline-Install');
  await page.mouse.click(701, 540);
  await layer(page, 'base');
  await page.locator('#in').click();
  await page.keyboard.press('r');
  await settle(page);
  const screen = PNG.sync.read(await page.screenshot());
  const [r, g] = pixel(screen, 177, 273);
  assert.ok(r - g > 75);
  await page.close();
  console.log('Offline HTML · file URL, no dependent requests, layer restoration and reset');
}
try {
  assert.equal((await fetch(site + 'src/main.js')).status, 404);
  assert.equal((await fetch(site + '..%2fpackage.json')).status, 404);
  assert.equal((await fetch(site + 'Knob1-offline.html')).status, 404);
  browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || 'chrome',
    headless: true,
    args: ['--enable-unsafe-swiftshader', '--disable-background-networking'],
  });
  await desktop();
  await phone();
  await file();
  assert.deepEqual(errors, []);
  console.log('PASS · dist only, no browser errors, all resources local');
} finally {
  if (errors.length) console.error(errors);
  await browser?.close();
  server.close();
  await rm(temp, { recursive: true, force: true });
}

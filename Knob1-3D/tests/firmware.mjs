import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { readFile, mkdir } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { serve } from '../serve.mjs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const appHash = '6dac69763433f7c3beac5248586abed576119db65bad6879be50f0e8f4778054';
const code = gunzipSync(await readFile('dist/esp32s3.wasm.gz'));
const header = code.indexOf(Buffer.from('e907024fb05c3740ee00000009000000', 'hex'));
assert.ok(header >= 0);
assert.equal(createHash('sha256').update(code.subarray(header, header+710496)).digest('hex'), appHash);
console.log('Verified embedded 0.2.25 release');
const server = process.env.SITE ? null : await serve();
const site = process.env.SITE || 'http://127.0.0.1:' + server.address().port + '/';
const browser = await chromium.launch({channel:'chrome', args:['--enable-unsafe-swiftshader','--disable-background-networking']});
const errors = [];
const shots = process.env.SCREENSHOT_DIR || 'screenshots';
await mkdir(shots,{recursive:true});
try {
  const page = await browser.newPage({viewport:{width:1440,height:900}});
  page.setDefaultTimeout(15000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text());
    if (m.type() === 'warning') console.warn(m.text());
  });
  const click = (x,y) => page.mouse.click(x,y);
  const wait = (selector, text) => page.waitForFunction(([s,t])=>document.querySelector(s).textContent.includes(t),[selector,text]);
  const layer = name => page.waitForFunction(n => document.querySelector('#model').dataset.layer===n,name);
  const button = name => page.locator('.layers [data-layer='+name+']').click();
  const shot = async name => {
    await page.waitForTimeout(770); // allow the camera and keycap animations to settle
    await page.screenshot({path:resolve(shots, name+'.png')});
  };
  const display = async name => {
    const expected = await readFile('public/display-assets/' + name + '.png');
    const exact = await page.evaluate(async reference => {
      const png = new Image();
      png.src = 'data:image/png;base64,' + reference;
      await png.decode();
      const lcd = document.querySelector('#preview');
      await lcd.decode();
      const canvas = document.createElement('canvas');
      canvas.width = 100;
      canvas.height = 310;
      const ctx = canvas.getContext('2d', {willReadFrequently: true});
      function rgb565(image) {
        ctx.drawImage(image, 0, 0);
        const { data } = ctx.getImageData(0,0,100,310);
        return new Uint16Array(31000).map((_,i) =>
          (data[4*i] >> 3) << 11 | (data[4*i+1] >> 2) << 5 | data[4*i+2] >> 3);
      }
      const pixels = rgb565(lcd), expected = rgb565(png);
      return lcd.src.startsWith('data:') && expected.every((p,i) => pixels[i]===p);
    },expected.toString('base64'));
    assert.ok(exact, name + ' LCD frame');
  };
  const hid = async bytes => { await wait('#packet',bytes); console.log(await page.locator('#telemetry').innerText()); };
  await page.goto(site);
  assert.equal(page.url(), site);
  assert.match(await page.title(), /Knob\.1 Layers/);
  console.log(page.url(), await page.title());
  await wait('#signal','ESP32-S3 · 0.2.25');
  assert.equal(await page.locator('#firmware').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('#loading').isVisible(), false);
  assert.equal(await page.locator('dialog[open]').count(), 0);
  await shot('Running');
  await click(320,465);
  await hid('01 00 00 04');
  await page.mouse.dblclick(1026,406);
  await hid('01 02 00 2f');
  await wait('#signal', '⇧/ · ?');
  await click(242,610);
  await layer('num');
  await click(756,469);
  await hid('01 00 00 22');
  await display('num');
  await click(242,610);
  await layer('base');
  await page.mouse.dblclick(701,540);
  await layer('emoji');
  await click(320,465);
  await hid('01 03 00 68');
  await click(1198,535);
  await hid('01 09 00 69');
  await shot('Running-Emoji');
  await display('emoji');
  await click(684,608);
  await layer('base');
  await click(1032,610);
  await layer('mouse');
  await click(1198,535);
  await hid('02 00 00 fe');
  await click(332,540);
  await hid('02 01 00 00');
  await button('base');
  await layer('base');
  await page.mouse.move(701,540);
  await page.mouse.down();
  await hid('01 09 00 2c');
  await page.mouse.up();
  await click(1280,266);
  await hid('04 e9 00');
  await click(1253,316);
  await hid('01 08 00 38');
  await page.locator('#guide').click();
  const before = await page.locator('#preview').getAttribute('src');
  await page.selectOption('#sample','61');
  await wait('#signal','Sample');
  await page.waitForFunction(prev => document.querySelector('#preview').src !== prev,before);
  await shot('Sample');
  await page.locator('#close').click();
  await button('emoji');
  await layer('emoji');
  await button('num');
  await layer('num');
  await button('mouse');
  await layer('mouse');
  await page.locator('#firmware').click();
  await layer('base');
  assert.match(await page.locator('#preview').getAttribute('src'),/base.png/);
  await page.setViewportSize({width:390,height:844});
  await page.reload();
  await wait('#signal','ESP32-S3 · 0.2.25');
  await button('emoji');
  await layer('emoji');
  await shot('Running-Mobile');
  await page.setViewportSize({width:844,height:390});
  await shot('Running-Landscape');
  await page.setViewportSize({width:1024,height:768});
  await shot('Running-Tablet');
  for (const [width,height] of [[961,720],[1080,800],[1180,800],[1181,768],[1280,720],[390,844],[375,667],[844,390],[740,360]]) {
    await page.setViewportSize({width,height});
    const overlaps = await page.evaluate(() => {
      const button = document.querySelector('#firmware').getBoundingClientRect();
      return [...document.querySelectorAll('header button, header a, .identity h1, .brand, .spec, .layers')].filter(el => {
        const b = el.getBoundingClientRect();
        return b.width && b.height && b.left < button.right && b.top < button.bottom && b.right > button.left && b.bottom > button.top;
      }).map(el => el.id || el.className || el.textContent);
    });
    assert.deepEqual(overlaps, [], 'Overlapping controls at '+width+'px');
  }
  if (server) {
    // Hold the WASM response until the visitor has selected a layer.
    const request = new Promise(resolve => page.route('**/esp32s3.wasm.gz*', resolve, {times:1}));
    await page.goto(site);
    const download = await request;
    await wait('#signal', 'Loading ESP32-S3');
    await button('num');
    await download.continue();
    await layer('num');
    await display('num');
    await page.goto(pathToFileURL(resolve('Knob1-offline.html')).href);
    await wait('#signal','ESP32-S3 · 0.2.25');
    await button('num');
    await layer('num');
  }
  assert.deepEqual(errors,[]);
  console.log('Firmware browser tests passed');
} finally { await browser.close(); server?.close(); }

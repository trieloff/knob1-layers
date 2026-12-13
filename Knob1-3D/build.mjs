import { build } from 'esbuild';
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
const out = new URL('./dist/', import.meta.url);
await mkdir(new URL('display-assets/', out), { recursive: true });
const save = (name, data) => writeFile(new URL(name, out), data);
const font = 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2';
await copyFile(font, new URL('inter.woff2', out));
const preset = 'Knob1-Layers.bttpreset';
const rules = await readFile('../Knob1/emoji/' + preset);
await save(preset, rules);
const files = {};
for (const name of ['base', 'num', 'mouse', 'emoji']) {
  const relative = 'display-assets/' + name + '.png';
  const png = await readFile('public/' + relative);
  if (png.readUInt32BE(16) !== 100 || png.readUInt32BE(20) !== 310)
    throw Error(relative + ' must be 100 × 310');
  files[name] = 'data:image/png;base64,' + png.toString('base64');
  await save(relative, png);
}
const licenses = (
  await Promise.all(
    ['three', '@fontsource-variable/inter'].map((name) =>
      readFile('node_modules/' + name + '/LICENSE', 'utf8'),
    ),
  )
).join('\n\n') + '\n\nNoto Emoji artwork, Copyright Google LLC. Adapted into RGB565 icons on black.\n' +
  (await readFile('public/APACHE-2.0.txt', 'utf8'));
await save('licenses.txt', licenses);
const html = await readFile('src/index.html', 'utf8');
const css = await readFile('src/viewer.css', 'utf8');
const bundle = await build({
  entryPoints: ['src/main.js'],
  format: 'iife',
  bundle: true,
  loader: { '.wav': 'binary' },
  write: false,
  target: ['safari16', 'chrome110', 'firefox115'],
  minify: true,
  legalComments: 'inline',
});
const js = bundle.outputFiles[0].text;
await save('index.html', html);
await save('viewer.js', js);
await save('viewer.css', css);
const embeddedFont = 'data:font/woff2;base64,' + (await readFile(font)).toString('base64');
const offline = html
  .replace('./' + preset, 'data:application/octet-stream;base64,' + rules.toString('base64'))
  .replace(
    '<link rel="stylesheet" href="./viewer.css">',
    () => '<style>' + css.replace('./inter.woff2', embeddedFont) + '</style>',
  )
  .replace(
    '<script defer src="./viewer.js"></script>',
    () =>
      '<script>window.framesEmbedded=' +
      JSON.stringify(files) +
      ';\n' +
      js.replace(/<\/script/gi, '<\\/script') +
      '</script>\n<!--\n' +
      licenses +
      '\n-->',
  );
await writeFile('Knob1-offline.html', offline);
console.log('Built dist/ and Knob1-offline.html');

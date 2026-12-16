# Knob.1 in 3D

A WebGL 2 viewer of the 78-key ANSI Work Louder Knob.1 with the custom macOS Dvorak layout. [Explore online](https://trieloff.github.io/knob1-layers/) or [install the firmware](../INSTALL.md).

![Emoji layer](preview.png)

## Open or serve

Run `npm ci` and `npm run build` in this directory to create the following files.

- Open [Knob1-offline.html](Knob1-offline.html) directly in a modern browser. It contains the renderer, font, four display images, the ESP32-S3 emulator, sound samples, BetterTouchTool preset and dependency licenses.
- For HTTP, use **only [dist/](dist/)** as the document root. The entry point is [index.html](dist/index.html). All asset paths are relative. There is no build or package install step to serve the prepared files.
- From the project folder run `node serve.mjs 4173` for a loopback-only server. It serves the public build and rejects paths resolving outside that directory. Stop it with Control+C.

## Boot the firmware

The [viewer](https://trieloff.github.io/knob1-layers/) automatically boots the public 0.2.25 release in a virtual ESP32-S3. Press a key to inspect the last nonzero USB report. Click the LCD to see the live frame or send an example bb context percentage. The layer buttons operate the emulated switches. Stop the worker to return to the instant preview.

The [standalone HTML file](https://github.com/trieloff/knob1-layers/releases/download/v0.2.25/Knob1-offline.html) boots the same binary offline. Open the [lightweight preview](https://trieloff.github.io/knob1-layers/#preview) to skip the emulator download. See [the emulator guide](emulator/README.md) for what the board models, timings and rebuild instructions.

## Use the model

| Action | Result |
| --- | --- |
| Drag on the board or background | Rotate and tilt |
| Pinch, scroll, or press + / − | Zoom |
| Right-drag, Shift-drag or use two fingers | Pan |
| Speaker | Mute or enable recorded key sounds. The setting is saved in this browser |
| Install | Read setup instructions and download the BetterTouchTool preset |
| Select a cap | Inspect the cap, Dvorak output, holds or double taps |
| Click left FP | Latch the number pad. Click again to return to the previous layer |
| Hold left FP | Show the number pad temporarily, as on the keyboard |
| Click right FP | Switch mouse mode on or off |
| Double-tap B on Dvorak | Enter Emoji. Tap any violet key repeatedly. Any other key exits and consumes that press |
| Click the screen | Inspect the current 100 × 310 display and layer guide |
| Drag a dial or click either side | Preview volume on the upper dial or undo and redo on the lower dial |
| 1 / 2 / 3 / 4 | Dvorak / Numpad / Mouse / Emoji |
| T or arrow keys | Toggle top view or adjust the camera |
| R or Reset | Restore the camera, Dvorak layer and dial previews |

The orange secondary letters identify the four displaced caps. The bumped F and J still occupy their QWERTY positions and type U and H. U and H type F and J. The right Alt cap sends right Control. Double-tap **unshifted grave** for ⸺ via BetterTouchTool. Shift + grave types ~.

The lighting illustrates USB-powered layer positions. The base has no backlight. The active layers illuminate only the 16 pad keys, 13 mouse controls or 12 emoji keys. Left FP keeps F10–F12 available and dark. The right bump identifies 5. White, amber and mint help distinguish digits, operators and the homing position.

## Emoji

| Dvorak keys | Output in order |
| --- | --- |
| A O E U | 😉 🚀 😀 👍 |
| H T N S | 🙏 👀 ✅ 🧵 |
| ← ↑ ↓ → | 👈 👆 👇 👉 |

After a pause or space, double-tap Dvorak B immediately left of M, or choose Emoji directly. The firmware preserves a fast bb inside words such as rabbit. Double-tap / for ?. The instant preview allows up to 360 ms between taps. The emulator gives pointer users 330 ms to repeat a B or / click while pausing the virtual clock. On the Mac, holding B invokes the palette with Control + Command + Space. The model describes this shortcut without executing it. Emoji artwork follows the browser's system font.

## Sound

The 24 kHz mono [sample bank](src/switches.wav) contains 11 matched press and release pairs isolated from a recording of the physical keyboard. Each impact has 72 ms of audio with a short fade. [Web Audio](src/sound.js) plays separate edges, varies the pitch slightly, avoids immediate repetition and reserves three heavier pairs for wide keys. No microphone permission is needed. The viewer stores only the sound preference. Keyboard shortcuts for camera and layer controls take priority over key previews.

## Modeling notes

Case proportions, key widths, dials and colors are modeled from the [supplied top-view photograph](https://framerusercontent.com/images/bHTrrebFn6BRgwF2cG9MnQ67HqI.jpg?width=2160&height=2160). Depths, materials and obscured surfaces are visual approximations. The viewer simulates key travel and dial feedback. The instant preview uses example frames. While the emulator is running, the model displays the pixels transmitted by the firmware over the virtual SPI bus. Both modes keep keystrokes inside the page.

## Source and verification

For development use recent Node.js and npm. The browser test uses installed Google Chrome through Playwright Core.

```sh
npm ci
npm run build
npm test
npm run test:browser
npm run test:firmware
```

- [src/layout.js](src/layout.js) encodes the switch positions and mappings from the prepared Layout.h, Controls.h and layout notes, including the updated punctuation and emoji shortcuts.
- [src/geometry.js](src/geometry.js) builds the machined case, sculpted keycaps, display, knobs and soft contact shadows. [src/legends.js](src/legends.js) draws the legends and function icons at high resolution.
- [src/model.js](src/model.js) owns the Three.js scene, lights, camera, raycasting and mechanical transitions. [src/main.js](src/main.js) handles pointer, touch and keyboard interaction.
- Replace `base.png`, `num.png`, `mouse.png` or `emoji.png` in [public/display-assets/](public/display-assets/) with 100 × 310 PNGs and rebuild to update both outputs. A direct replacement in [dist/display-assets/](dist/display-assets/) affects only the served copy.
- [tests/](tests/) covers the matrix, layer masks, gesture restoration, mapped key clicks, dials, controller buttons, responsive layouts and standalone HTML. The browser run regenerates local screenshots and closes its temporary loopback server.

Three.js, Inter and [Google Noto Emoji](https://github.com/googlefonts/noto-emoji#license) license notices are in [dist/licenses.txt](dist/licenses.txt).

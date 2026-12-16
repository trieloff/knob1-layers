# Knob.1 Layers

[Run the ESP32-S3 firmware](https://trieloff.github.io/knob1-layers/) · [Lightweight 3D preview](https://trieloff.github.io/knob1-layers/#preview) · [Install and recover](INSTALL.md) · [Firmware 0.2.25](https://github.com/trieloff/knob1-layers/releases/tag/v0.2.25) · [BetterTouchTool preset](https://github.com/trieloff/knob1-layers/releases/download/v0.2.25/Knob1-Layers.bttpreset)

An independent firmware and interactive guide for the ANSI Work Louder Knob.1 on macOS Dvorak. Click the keys to hear recorded press and release sounds. Rotate the model, turn the dials or open the guide to inspect a layer. The browser demo runs locally without a connected keyboard.

The website and [offline viewer](https://github.com/trieloff/knob1-layers/releases/download/v0.2.25/Knob1-offline.html) automatically boot the public 0.2.25 binary in an [emulated ESP32-S3](Knob1-3D/emulator/). Click left FP and the J cap to see the HID report for 5. The virtual board drives the LCD and key lighting. Open the LCD to send a sample bb status. USB stays inside the browser. Bluetooth and charging require physical hardware.

[![Dvorak keyboard with the violet Emoji layer active](Knob1-3D/preview.png)](https://trieloff.github.io/knob1-layers/)

| Gesture on the keyboard | Result |
| --- | --- |
| Tap A O E U or H T N S | Dvorak letters. Hold for home-row modifiers |
| Hold left FP | Number pad with 5 on the right homing bump, six operators and Space for 0 |
| Tap right FP | Mouse mode with arrow movement, ; and Q buttons, and three Bluetooth slots |
| Tap B twice after a space or pause | Emoji mode. A fast bb within a word stays literal. Try S for 🧵, arrows for pointing hands, any unmapped key to exit |
| Hold B | Native Mac emoji palette |
| Double-tap a vowel or punctuation | ä ö ü € ⸺ « » … — and `//` → `?` |

**Charge from a Mac.** With 0.2.25, the [USB monitor](https://github.com/trieloff/knob1-layers/releases/download/v0.2.25/charge.py) can start one supervised session per boot. Confirm the code on the keyboard. Choose the default 80% ceiling or explicitly select 90%. Charging can stop earlier. The [charging guide](INSTALL.md#5-charge-from-a-mac) explains setup, supervision and stop controls.

**Experimental hardware support.** The application targets one tested ESP32-S3 board with the stock 0.6.0 layout. Check [compatibility, backup and recovery](INSTALL.md) before installing. This project is independent of Work Louder.

## Explore the source

- [Firmware and layout](Knob1/README.md) with [matrix logic](Knob1/KnobUSB/Engine.h), [display](Knob1/KnobUSB/Dashboard.h) and [tests](Knob1/tests/)
- [3D viewer](Knob1-3D/README.md) with 78 interactive keys, four layers, 11 recorded sound pairs, desktop and touch controls, and a standalone HTML build
- [Mac mappings](Knob1/emoji/keys.json) and a [text-only preset generator](Knob1/emoji/preset.py)
- [Optional bb status plugin](Knob1/bb-plugin-knobstatus/README.md) for a live model name and context gauge

Run `./Knob1/test.sh` for the firmware logic tests. Run `./publish.sh` to rebuild the GitHub Pages files under `docs/`. The latter requires Python 3, Node.js and npm. The site uses Three.js, Inter and Noto Emoji artwork. See [notices](docs/licenses.txt).

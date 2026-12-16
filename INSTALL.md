# Install Knob.1 Layers on a Mac

This independent firmware was developed on a **78-key ANSI Work Louder Knob.1**, ESP32-S3 with 16 MiB flash, running [stock 0.6.0](https://github.com/worklouder/knob-fw-releases/releases/tag/v0.6.0). It has a Dvorak layout, a USB keyboard and mouse, three Bluetooth slots, two dials, a display and layer lighting.

**Check compatibility first.** ISO, Knob F1 and other Work Louder boards are excluded. Changing firmware can leave a keyboard temporarily unusable. Keep another keyboard handy and save your Input layout. Read [Return to stock](#return-to-stock) before starting. You can explore the 3D demo without connecting any hardware.

**Charging is experimental and requires supervision.** Use the [Mac monitor](#5-charge-from-a-mac) or the [on-device controls](Knob1/README.md#supervised-charging). Use a known-good data cable, keep the Mac awake, stop charging before any firmware change and stay with the keyboard. Leave charging off if you cannot supervise it. The available temperature measurement is from the charger chip. Battery cell temperature is unknown.

**Already running an earlier Layers release?** The public installer starts from stock 0.6.0. Use the original backup and [return to stock](#return-to-stock) first. Keep that backup. Use a separate checkout and an empty `--backup-dir` for the new installation.

## 1. Prepare the files

Quit Work Louder Input. Keep only the target Knob.1 connected among Espressif devices. Use a direct USB data connection with the keyboard on. These commands use macOS, Python 3.11 or later, Git and curl.

```sh
git clone --branch v0.2.25 --depth 1 https://github.com/trieloff/knob1-layers.git
cd knob1-layers
python3 -m venv .venv
source .venv/bin/activate
python -m pip install esptool==5.3.1 hidapi==0.16.0
curl -fLO https://github.com/worklouder/knob-fw-releases/releases/download/v0.6.0/firmware_0.6.0_merged.bin
curl -fLO https://github.com/trieloff/knob1-layers/releases/download/v0.2.25/KnobUSB-experimental.app.bin
```

The [installer](Knob1/tools/installer.py) verifies both downloads against pinned SHA-256 values. The Layers file contains the application only. **Never load it into Input or write it at offset zero.** The stock image supplies a reference and the recovery application.

## 2. Identify the loader and check the board

Run the following commands separately. The first list is your baseline. The stock HID command requests a restart into the USB loader. Wait a few seconds before the second list.

```sh
python Knob1/tools/installer.py ports
python Knob1/tools/installer.py loader
python Knob1/tools/installer.py ports
```

If already in the loader, skip the loader command. Check which port disappears and returns with this particular cable. A loader appears as Espressif 303A:1001. **Many unrelated devices have this ID.** Stop if the target is ambiguous. If no version reply arrives, check for competing apps and the correct model and stock version. Do not force the update.

Set PORT to the exact port from the preceding step, replacing the example. The check reads the chip type, flash size, boot area, partition table and stock application. It runs a temporary RAM stub and makes no flash write.

```sh
PORT=/dev/cu.usbmodemEXAMPLE
python Knob1/tools/installer.py check --port "$PORT"
```

Proceed only after a stock image match. If the keyboard leaves loader mode, repeat the loader and port identification steps.

## 3. Back up, install and test

```sh
caffeinate -i python Knob1/tools/installer.py install --port "$PORT"
```

The helper repeats the checks, reads the full 16 MiB, checks the backup against the device and saves it in `~/Knob1-private-backup`. It refuses to overwrite an existing backup. Keep both files together and private. They may contain Bluetooth keys and personal settings. A new empty directory can be selected with `--backup-dir`.

The application is written at `0x10000`. The loader, partition table, settings and filesystem are outside the write. Keep USB connected through verification and restart. Wait about five seconds with all keys released. The display and USB keyboard should start. Leave Input closed while running Layers.

Select **Dvorak** under macOS Keyboard → Input Sources. In a blank TextEdit document, the row after Caps Lock should type `aoeuidhtns-`. Hold U and tap H for uppercase H. Hold left FP and press H for 5. Tap right FP once for mouse mode, then once more to exit. See the [complete guide](Knob1/README.md) for Bluetooth, the screen, the dials and gestures.

## 4. Import the shortcuts

1. Install [BetterTouchTool](https://folivora.ai/). Download [Knob1-Layers.bttpreset](https://github.com/trieloff/knob1-layers/releases/download/v0.2.25/Knob1-Layers.bttpreset) or use the file in `Knob1/emoji`.
2. Open the file in BetterTouchTool, inspect the rules and enable **Knob.1 Layers** alongside your own presets. Skip this step if equivalent rules are already installed. Remove or disable just that preset to undo the import.
3. After a pause or space, double-tap B, then tap A O E U and H T N S for 😉 🚀 😀 👍 and 🙏 👀 ✅ 🧵. The arrows produce 👈 👆 👇 👉. A single Space leaves Emoji mode silently. Two quick unshifted backticks on the base layer give ⸺. Double-tap `/` for `?` without a preset.

The [preset](Knob1/emoji/Knob1-Layers.bttpreset) contains only 13 global text actions. It uses Control + Shift + F13–F20, Control + Command + F13–F16, and right Control + left Shift + grave. The Mac must be running BetterTouchTool for these symbols over either USB or Bluetooth. The native vowel, Euro and remaining punctuation shortcuts work independently.

Hold B alone on the base layer for 350 ms to send Control + Command + Space. If the [Mac character viewer](https://support.apple.com/guide/mac-help/use-emoji-and-symbols-mchlp1560/mac) fails on every keyboard, try Edit → Emoji & Symbols in TextEdit. An app can keep Secure Input active. On the development Mac, saving the recording and quitting QuickTime Player restored the native picker. Keep security settings enabled.

## 5. Charge from a Mac

The public 0.2.25 firmware includes Mac-supervised charging. The script runs locally. The browser demo cannot control the physical charger. Read the [power notes](Knob1/README.md#supervised-charging) first. Use a cool, undamaged keyboard on a clear, hard surface. Stay with it, use a direct USB-C to USB-C connection, switch to USB mode and close any other serial monitor. The bb display feed may pause during charging.

From the checkout with the virtual environment above, first check the readings, then start **one** session.

```sh
source .venv/bin/activate
python Knob1/tools/charge.py temperature
caffeinate -i python Knob1/tools/charge.py supervise
```

The monitor defaults to **80%**. To choose **90%**, append `--target 90` to the supervise command before starting. If multiple Layers keyboards are connected, specify `--serial` with the intended USB serial number. The [standalone monitor](https://github.com/trieloff/knob1-layers/releases/download/v0.2.25/charge.py) uses the same script and requires Python 3 and pyserial.

1. Check the ceiling on the keyboard display. Within 60 seconds, type the six digits into the Terminal prompt and press Return. Input stays hidden. Tap F9 to cancel on the keyboard. If you did not request a charge, ignore the code.
2. Keep Terminal open. The monitor verifies the settings with charging disabled. A successful 30-second test continues into a supervised session lasting up to 60 minutes including the test. The requested percentage is a ceiling. A taper stop or another limit can end the session earlier.
3. **Tap F9 in any layer or press Control+C in Terminal to stop.** Check that the charge countdown ends and review the monitor output. A lost heartbeat stops charging after eight seconds. There is no automatic restart. Investigate any fault before retrying.

The [technical guide](Knob1/README.md#mac-supervised-session) covers the reduced voltage, temperature readings, stop conditions and diagnostic history. The code only confirms the current request. The keyboard has no shared release password and never starts a charge merely from plugging in.

## Return to stock

1. Stop charging and close Input and any display feed. Keep the original backup folder and the merged stock image. Use the same repository and Python environment as above.
2. With USB connected, hold both FP keys for four seconds to request the loader. If Layers cannot start, try holding Escape when powering on with USB and release it after two seconds. These are firmware recovery gestures. A non-bootable application can require vendor assistance. Recheck the port before proceeding.
3. Run the commands below with the actual port. If you selected a custom backup folder, supply the same `--backup-dir`.

```sh
source .venv/bin/activate
python Knob1/tools/installer.py ports
PORT=/dev/cu.usbmodemEXAMPLE
caffeinate -i python Knob1/tools/installer.py restore --port "$PORT"
```

Recovery checks the board against its private backup and restores the official application only. It preserves current settings and files. Wait for verification, restart and the stock USB keyboard before reopening Input. Stop if checks fail. Never erase the chip or flash another model’s image.

## What was tested

Development builds exercised the supervised charging logic on one keyboard. The new public confirmation flow was tested in software. The virtual ESP32-S3 drove the code display and rejected a wrong answer. Simulated serial and charger tests covered approval, the 80% and 90% limits, timeouts and shutdown. A complete public-build charging session on physical hardware remains unverified.

USB, Bluetooth typing and mouse input, layer LEDs, both dials, display, shortcut insertion and the native palette were exercised on one development keyboard. The public download was rebuilt from the same source with local compiler paths removed and passed ESP32-S3 image validation. The portable installer was tested against simulated flash including recovery and mismatch rejection. It has not been run end to end on a second physical board. The development keyboard used a separate device-specific flasher.

The stock HID loader request and hardware checks follow the [host protocol notes](https://github.com/uygar/unofficial-worklouder#host-protocol), [Knob hardware map](https://github.com/uygar/unofficial-worklouder/tree/main/knob) and [Espressif’s flash documentation](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html).

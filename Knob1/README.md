# Knob.1 Layers 0.2.18

Independent firmware for this ANSI Knob.1 with the **macOS Dvorak** input source. Physical F and J retain the homing bumps and type U and H. Start with the switch on and keep the keys released for about five seconds during startup.

**Charging is manual and experimental.** See [Supervised charging](#supervised-charging) before using it. Read the [installation and recovery guide](../INSTALL.md) before flashing. Keep Input closed while using Layers. The release application binary belongs at `0x10000` and is unsuitable for Input’s merged-image updater.

![Main, mouse, numpad and Bluetooth screens](screens.png)

## Controls

| Gesture | Result |
|---|---|
| Hold left FP, second from the left on the bottom row | Number pad, with only its 16 keys lit on USB |
| Left FP with F G C, D H T, B M W, Space | 789, 456, 123, 0 using Dvorak positions |
| Left FP with R L, N S, V Z | Divide and multiply, minus and plus, equals and decimal point |
| Tap right FP, just left of the arrow cluster | Toggle mouse mode. Tap again to resume normal use of the arrows |
| In mouse mode, hold any arrow or two adjacent arrows | Move, accelerating over time. Release to stop |
| In mouse mode, hold `;` or `Q` | Left or right mouse button. Keep `;` down and move to drag |
| First dial | Volume |
| Second dial | Undo and Redo with Command+Z and Command+Shift+Z under Dvorak |
| Tap A, O or U twice quickly | ä, ö or ü. Hold Shift for Ä, Ö or Ü |
| Double-tap backtick, apostrophe, comma, period or hyphen | ⸺ « » … — in that order. See [Typing](#typing) |
| Tap E twice quickly | € via Option+Shift+2. Hold E for Command as before |
| Double-tap B on the base layer | Enter [Emoji mode](#emoji-mode). Tap any unmapped key to exit silently |
| Hold B on its own for 350 ms | Open the Mac emoji palette with Control + Command + Space |
| Mouse mode + F1, F2 or F3 | Select Mac, Vision Pro or iPhone/iPad. Changing slots restarts the keyboard |
| Mouse mode + F9 | Hold for two seconds to start supervised charging. Tap to stop |
| With USB connected and switch OFF | Hold right FP and F9 together for two seconds to start supervised charging. Tap F9 to stop |
| Mouse mode + F10 | Pair in the selected slot. Occupied slots require confirmation |
| Mouse mode + F11 | Reconnect a bonded Bluetooth host |
| Mouse mode + F12 | Return to USB |
| Both FP keys held for four seconds | Recovery loader. Use only for firmware recovery |

## Emoji mode

Quickly tap **B** twice, immediately to the left of M. The [screen guide](display-assets/emoji.png) shows eight home-row keys and an inverted T for the arrows. With USB power, those twelve keys light up violet. The labels below refer to Dvorak output, so U and H are the two keys with homing bumps.

| Keys, from left to right | Result in order |
|---|---|
| A O E U | 😉 🚀 😀 👍 |
| H T N S | 🙏 👀 ✅ 🧵 |
| ← ↑ ↓ → | 👈 👆 👇 👉 |

Each press inserts one emoji. Keep tapping to insert more. Press **Space** or any other unmapped key once to leave without sending it. Press Space again to type a space. Double B also exits silently. From the base layer, hold B alone for 350 ms for the [Mac character viewer](https://support.apple.com/en-ie/102650). Command + B still works and left FP + B still types 1.

### Mac companion

The keyboard sends Control + Shift + F13–F20 for the home row and Control + Command + F13–F16 for the arrows. BetterTouchTool converts these shortcuts into text on the configured Mac over USB or Bluetooth. These are global shortcuts. Other devices, including the phone and headset, need their own mapping to insert emoji.

The [portable preset](emoji/Knob1-Layers.bttpreset) imports all twelve rules and the two-em dash. Alternatively, the Python helper manages only the twelve emoji. Choose one method. To check them, run `python3 emoji/shortcuts.py check` from this folder. Use `install` on a new Mac with BetterTouchTool running, or `remove` to remove this set. The [installer](emoji/shortcuts.py) uses the [BetterTouchTool AppleScript API](https://docs.folivora.ai/docs/scripting/apple-script/), checks for conflicting combinations and records the new trigger IDs in `~/Library/Application Support/Knob1 Layers/emoji.json`. Keep that file for removal. The existing two-em dash rule is separate.

The [mapping](emoji/keys.json) supplies both Mac text and screen artwork. The firmware already contains the icons. To regenerate them with Node.js, curl and ImageMagick, run `node emoji/compile.mjs`. The [Noto Emoji artwork](https://github.com/googlefonts/noto-emoji#license) is copyright Google LLC, distributed under [Apache 2.0](emoji/APACHE-2.0.txt), scaled to 24 × 24 and composited on black in RGB565.

## Left FP number pad

Use the **right homing bump** for **5**. This is Dvorak H, the physical J position. The screen underlines it in green. The white digits and amber operators sit above their Dvorak letters. The two operator columns send dedicated keypad keys.

| Row | Left | Center | Right | Operator | Operator |
|---|---|---|---|---|---|
| Top | F → 7 | G → 8 | C → 9 | R → `/` | L → `*` |
| Home | D → 4 | **H → 5** | T → 6 | N → `-` | S → `+` |
| Bottom | B → 1 | M → 2 | W → 3 | V → `=` | Z → `.` |

**Space types 0**. [View the screen preview](numpad-preview.png). The former left-hand symbols now send their plain base keys. Use the regular number row with Shift for punctuation. Left FP + F10, F11 and F12 still control Bluetooth and USB, but those three keys stay dark in the number layer.

Left FP temporarily overrides mouse mode. Releasing it restores the prior layer. In mouse mode the arrow keys, two click buttons, F1–F3 and F9–F12 light up. The normal layer is dark. Lighting stays off on battery power.

## Wireless

![Mouse mode, number pad, discovery, PIN entry, reconnect and charging screens](guides.png)

The mouse illustration shows the two click keys on their buttons. A button brightens when pressed. The four arrows on the mouse move the pointer. The highlighted row below the mouse shows which Bluetooth slot is selected. Each slot remembers one host. The labels describe the intended devices. The keyboard cannot identify the host model itself. F3 can remember either an iPhone or an iPad at one time. The selected slot persists after restart. A normal wired boot starts on USB. With USB connected, the keyboard display and bb feed still work while the keyboard and pointer use Bluetooth.

| Mouse mode key | Display | Name in Bluetooth settings |
|---|---|---|
| F1 | MAC | Knob.1 Layers (the existing Mac pairing) |
| F2 | VISION PRO | Knob.1 Layers 2 |
| F3 | IPHONE/IPAD | Knob.1 Layers 3 |

1. Tap right FP, then F1, F2 or F3. Changing slots briefly restarts the keyboard. A saved host can reconnect without a PIN.
2. On WAITING, tap F10 to pair in that slot, or F1–F3 to switch. From USB or an active connection, tap right FP then F10. A saved slot shows **SAVED** first. Esc cancels and leaves the pairing intact. Left FP + Delete removes that slot’s old bond immediately and starts pairing. Pairing failure does not restore the deleted bond.
3. Select the matching name on the host within 90 seconds. Enter the private six-digit PIN on the number row and press Return. Backspace removes a digit. The display shows only the count.
4. LINKED appears after authentication and keyboard and pointer subscriptions. Test with the USB cable attached. Right FP toggles mouse mode and the arrows move the pointer.

**To get typing back over USB**, hold left FP and tap F12. While pairing or waiting, F12 or Esc alone also works. On USB power, a stalled reconnect switches back to USB after 20 seconds. The 90-second pairing window has a separate timer. While waiting, F10 starts pairing. Once online, tap right FP then F11 to reconnect to a saved host. Changing the route exits mouse mode. Unplugging requests Bluetooth and reconnecting requests USB.

On 0.2.5 the Mac began setting up input while the PIN was still being typed. Its Bluetooth service declined to create a keyboard before encryption and pairing later finished without a working input device. Version 0.2.6 requires authenticated reads of the HID information, report map and report references, and authenticated subscription writes. A similar macOS issue is documented in [these BLE implementation notes](https://github.com/nlink-jp/knowledge/blob/main/docs/en/embedded.md). The USB status line includes a subscription mask. Bits 1, 2 and 4 indicate keyboard, pointer and media respectively (22 with all three). Sending `@USB` followed by a newline to the wired maintenance port selects USB. Pairing still requires a physical action.

If the Mac saved a pairing from 0.2.5 and never creates an input device, use ⓘ in Bluetooth settings to forget **only Knob.1 Layers**, then repeat the steps above. It can take a minute for the entry to reappear under Nearby Devices. F11 is for a working saved pairing. Confirm replacement on the keyboard only if you intend to pair again.

This is experimental BLE HID. It uses authenticated encrypted reports, a separate device identity and namespaced bond storage. Battery runtime has not been measured. On battery, the screen dims after 10 seconds, goes dark after 30 seconds, and the keyboard enters deep sleep after 15 minutes without input. A missing gauge, low charge or an out-of-range voltage also stops battery operation. Power-cycle to restart after deep sleep.

## Supervised charging

**Stay with the keyboard.** This unit reports the temperature of the MAX77972 chip. We cannot measure the battery cell’s temperature. Use an undamaged keyboard at room temperature on a clear, hard surface. Stop using it if you notice unusual heat, odor, swelling or leakage. See the [U.S. Fire Administration's battery guidance](https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/batteries/).

Use the tested USB-C to USB-C connection to the awake Mac. Leave the cable connected. USB keeps the controller running even with the switch OFF. In that position the firmware blocks normal typing and shows the battery and charging controls. Neither plugging in nor flipping the switch starts a charge.

| Switch | Start a test or session | Stop early |
|---|---|---|
| ON | Tap **right FP** to enter mouse mode. Hold **F9** for two seconds and release. | Tap **F9** in mouse mode. If typing, enter mouse mode first. |
| OFF | Wait for **OFF**. Hold **right FP**, add **F9**, hold both for two seconds and release. | Tap **F9** on the OFF screen. |

1. The first start after each boot checks the power source for three seconds, then runs a **30-second test**. Watch the **TEST** countdown. At the end, charging stops. The **60 MIN SESSION** or **HOLD F9 60MIN** prompt means the next session is available. Only a countdown indicates active charging.
2. Repeat the start gesture for up to **60 minutes** under supervision. Tap right FP to leave mouse mode if you want to type. Changing the power switch with USB still connected can leave the charge running.
3. Charging stops at **80%** reported charge or **4.10 V**, whichever comes first. Disconnecting USB, host suspend and changing Bluetooth slots also end a session. There is no automatic restart. If **CHG ERROR** appears, record the error number and investigate before retrying. Do not bypass these checks.

The firmware leaves the original 1.05 A battery charge target, 4.20 V charger setting and automatic input detection intact. It requires the USB-C current advertisement and the chip’s automatic input limit to agree at 1.5 A or 3 A. A default-current port or a standalone power adapter does not qualify. The 1.5 A offer on this Mac takes precedence over the USB 2.0 figure under [USB-IF section 4.6](https://www.usb.org/sites/default/files/USB%20Type%20C%20Functional%20Test%20Specification%202024%2003%2003.pdf#page=25). The earlier attempt to set a manual 300 mA input limit was ineffective and has been removed.

[Charging.h](KnobUSB/Charging.h) checks the source, charger settings, status flags, voltage, reported state of charge, input and battery currents and chip temperature roughly every 250 ms. It allows up to 3.5 seconds of healthy standby while the gauge wakes. A return to standby after charging starts stops the test. The firmware enables the charger watchdog before raising the enable pin. On normal stop, it lowers that pin and checks that charging is inhibited before restoring the original watchdog setting. It never writes charger NVM. See the [MAX77972 data sheet](https://www.analog.com/media/en/technical-documentation/data-sheets/max77972.pdf) and [implementation guide](https://www.analog.com/media/en/technical-documentation/user-guides/max77972-software-implementation-guide.pdf).

**Verified on this keyboard.** On 13 December 2026, Layers 0.2.14 passed a supervised 30-second test. The test started with the switch OFF and continued when switched ON. USB input became ready again. The gauge reported about 1.07 A into the battery while charging. At 30 seconds the chip temperature was 32.4 °C. The charge pin then went low, live battery current returned to 0 mA and the original watchdog setting was restored. The next session ran for 27 minutes and 39 seconds until the measured voltage reached 4.10 V under load. The gauge rose from 16.6% to 34.1%. The charger stopped, the enable pin went low and live battery current returned to zero. The charge percentage can settle slightly lower afterward. The 60-minute timer and 80% limit have only been simulated. The charging guard is unchanged in 0.2.18.

USB diagnostics include the most recent charge decision in RAM with `@SAMPLE`, a fixed register list with `@POWER`, a once-per-boot check with the enable pin held low using `@CHECKPOWER`, and a stop request with `@STOP`. Terminate each command with a newline. There is no serial charge-start command. A status query with `?` reports state, error number, time remaining in seconds for the test or minutes for a session, and the test result. The `ma` field retains the last battery current sample used for a charge decision. Use `@POWER` for the live reading after shutdown.

## Live bb status

![USB, Mac, Vision Pro and mobile device screens](display-preview.png)

The [knobstatus plugin](bb-plugin-knobstatus/README.md) runs alongside bbknob. It sends the most recently read thread's model, context percentage and status over the Knob.1 USB port. A thread can be pinned manually. The display shows battery charge, the model, a ring for the percentage of context used, the thread state and a USB or device icon. With no feed it shows the connection and a colored wave. Both dials keep their functions. The display writes native RGB565 colors in 20-row strips directly into the 4,000-byte transfer buffer. Its 100 × 310 canvas keeps the rounded corners black and reserves the outermost 24 rows at both ends. A missing context value shows two dashes. The bb feed expires after 20 seconds without updates and is unavailable when unplugged.

## Typing

[Engine.h](KnobUSB/Engine.h) implements tap/hold timing and same-hand roll handling adapted from the [Voyager layout](https://configure.zsa.io/wireless-voyager/layouts/yPo4l/GGbbbA/0). The two four-key Space combos are Dvorak `; Q J K` and `M W V Z` within 40 ms on the base layer. The Voyager's complete Auto Shift and Tap Dance behavior is outside this build.

For vowels, B and the five punctuation shortcuts, the shortcut window is **35 ms during fast typing** and **75 ms after a pause or a space**. The first tap uses the shorter window if it begins less than 180 ms after pressing another letter. The second press must arrive before the window expires, measured from the first release. A different key commits the first letter immediately. Home-row hold times are unchanged.

To type `ö` in the middle of a word, pause briefly before the first O, then tap it twice quickly. A, O and U use native Option+U followed by the vowel. Shift applies to the vowel. E uses Option+Shift+2 for €. The vowel shortcuts work independently of BetterTouchTool.

### Punctuation

The [Oryx Main layout](https://configure.zsa.io/wireless-voyager/layouts/yPo4l/GGbbbA/0) supplies the shortcuts below. Use macOS Dvorak and the base layer. For ⸺, tap the backtick key just left of 1 twice **without Shift**. Shift + grave still types ~. To enter literal backticks in a row, pause between them.

| Double tap | Result | Shortcut sent |
|---|---|---|
| Two backticks | ⸺ two-em dash | Right Control + left Shift + grave |
| `''` | « | Option + backslash |
| `,,` | » | Option + Shift + backslash |
| `..` | … | Option + semicolon |
| `--` | — em dash | Option + Shift + hyphen |

The two-em dash uses the existing BetterTouchTool rule on this Mac. Layers sends the recorded right Control and left Shift first, then presses and releases grave before releasing the modifiers. Other devices need an equivalent shortcut for ⸺. The remaining four use the active input layout, so the results on other hosts depend on their keyboard settings. Holding a punctuation key for 180 ms lets it repeat normally.

**Undo a shortcut.** Hit Backspace as the next key within one second to turn ä, ö, ü or € back into a, o, u or e, or restore a single original punctuation character. Shift is preserved. Another Backspace deletes the letter. The firmware sends Backspace and the original character, so keep the cursor where the shortcut was typed. A different key, a dial turn, mouse mode change or mouse action on the keyboard cancels the correction.

**Typing speed.** The USB service accepts `@TIMING` on a line by itself. It reports aggregate estimates for the current session. No text or individual key history is retained.

The physical key column uses US QWERTY positions. The last column belongs to the separate unapplied stock timing trial.

| Physical key | Mac Dvorak | Prototype hold | Prototype term | Stock trial |
|---|---|---|---:|---:|
| A | A | Left Control | 200 ms | 170 ms |
| S | O | Left Option | 180 ms | 165 ms |
| D | E | Left Command | 150 ms | 150 ms |
| F | U | Left Shift | 200 ms | 150 ms |
| J | H | Right Shift | 200 ms | 150 ms |
| K | T | Right Command | 200 ms | 150 ms |
| L | N | Left Option | 200 ms | 165 ms |
| ; | S | Right Control | 160 ms | 160 ms |

## Build and verification

[Work Louder's public release](https://github.com/worklouder/knob-fw-releases/releases/tag/v0.6.0) provides the compiled image. I found no buildable Knob source or Knob target in [QMK's Work Louder directory](https://github.com/qmk/qmk_firmware/tree/master/keyboards/work_louder). The ESP32-S3 is outside [upstream QMK's supported controllers](https://docs.qmk.fm/compatible_microcontrollers). This is an independent C++ application using the Espressif Arduino core and TinyUSB with an ESP-IDF entry point.

The [unofficial hardware notes](https://github.com/uygar/unofficial-worklouder/blob/c12a6e78c8aa03035a6ccccb2681205b931bc3ee/knob/README.md) describe a 6 × 14 direct matrix. The pin table bytes and sparse bottom-row mask match the official binary's offsets. A physical pass across the home row returned `aoeuidhtns-` in Mac Dvorak. Holding U and tapping H produced uppercase H. The typist reported responsive normal typing. The physical number-pad test produced 789456123. The earlier FP lighting patterns were visually confirmed on this ANSI keyboard, including alignment on the lower letter row and darkness on release. No hardware latency measurement was taken. Power transitions and the physical recovery shortcuts still need testing. The firmware uses 5 ms debounce and a six-key HID report plus modifiers. Other boards and ISO layouts are unverified.

Run from this directory on the Mac with the existing Arduino CLI 1.5.1, esp32:esp32 3.3.11, esptool 5.3.1 and Apple Clang. Set XTENSA_NM to the toolchain's xtensa-esp-elf-nm path on other installations.

```sh
./test.sh
./build.sh
(cd build && shasum -a 256 -c SHA256SUMS)
```

[Tests](tests/engine.cpp) exercise the production key logic with synthetic matrix events under AddressSanitizer and UndefinedBehaviorSanitizer. All 1,115 cases passed, including 48 Space-combo permutations and 1,000 randomized sequences ending in a neutral report. The [lighting tests](tests/lights.cpp) check 78 physical positions and the base, 16-key number pad, mouse, pairing, passkey, replacement and retry masks. [Control tests](tests/controls.cpp) cover mouse reports, clicks, dragging, exit while pressed, both encoder directions, transport shortcuts, the six native umlauts, the Euro sign, both double-tap boundaries, the words `good` and `need`, single and held E, status parsing, Bluetooth input readiness, fallback timers and rounded display bounds. The physical checks on the earlier build covered keyboard entry, the dials, mouse movement, clicks and mode switching. The display and native umlauts were confirmed on 0.2.1. On 0.2.6, the Mac completed a fresh pairing, registered **Knob.1 Layers** over Bluetooth Low Energy and subscribed to the keyboard, mouse and media reports. The user confirmed typing and pointer movement over Bluetooth while the USB cable remained attached. After a switch to USB, left FP + F11 restored the encrypted Bluetooth connection and all three subscriptions without a second PIN. Reconnection after a full power cycle has not been tested. macOS read the battery level once. The BLE battery service has no change notifications, so the Mac's percentage can go stale. The display reads the gauge directly.

On 0.2.7 the keyboard changed from slot 1 to slot 2 and back. The Mac reconnected and typing worked with its original bond. Pairing independent hosts to slots 2 and 3 remains untested. The [charging tests](tests/charging.cpp) simulate the measured idle profile, hold timing, a 30-second test, a 60-minute session, timer rollover and 21 interruptions. These simulations do not validate physical cell safety.

The [punctuation tests](tests/punctuation.cpp) cover both Shifts, command and option chords, hold behavior, layer changes, correction and timing boundaries. The [display tests](tests/display.cpp) compare the pixels prepared for each panel transfer with a complete frame at every percentage, check the rounded bezel and exercise all three host labels. The sample base frame contains 312 distinct colors.

Physical testing confirmed « » … — and the new layout and display on 0.2.16. Two unshifted backticks produced ⸺ on 0.2.17 with the existing BetterTouchTool shortcut. The 3D model uses the same display previews. Its values are examples and do not read the connected keyboard.

The [Emoji tests](tests/emoji.cpp) check B timing, overlap, modifiers, layer precedence, the palette shortcut, all 12 output sequences, their LED channels and all 66 silent exits. On 0.2.18 the device verified the application and boot area, started USB input, display, lighting and the Bluetooth controller. The Mac companion decoded all twelve stored symbols. Physical taps inserted emoji, and the native palette opened after QuickTime Player released Secure Input.

The build script checks the ELF for the custom entry point and the absence of Arduino's default startup and the standard whole-NVS erase function. It checks the ESP32-S3 application hash and saves only the application and its inspection results. No upload step is included. The Arduino build's precompiled library version and timestamp appear in the image metadata.

Optional reference checks with local copies of the release and the Oryx source ZIP follow. The second command regenerates the proposed timing file from the original Knob device keymap.

```sh
python3 tools/verify.py /path/to/firmware_0.6.0_merged.bin /path/to/voyager.zip
python3 tools/tune.py /path/to/original/keymap.json > stock/timing-trial.json
```

The public 0.2.18 application SHA-256 is `49aec0cf50839329685da2770979883124f16bef900716626dd292d1c48105e0`. Rebuilding may change the hash. Retain the original binary for comparison.

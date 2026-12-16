# A virtual Knob.1

The [viewer](https://trieloff.github.io/knob1-layers/) automatically boots Layers 0.2.25. The first boot downloads about 1.4 MB for the emulator. Choose **Stop firmware** or open the [instant preview](https://trieloff.github.io/knob1-layers/#preview) for a lighter version. The emulator works without a keyboard, WebUSB permissions, a server process on your Mac or BetterTouchTool.

1. Click left FP, then the J cap. Expect **5** and a keyboard HID report containing `22`. Click left FP to release it.
2. Double-click B, then tap A. Expect **⌃⇧F13 · 😉**. The guest sends the shortcut. The host preview annotates it with the matching BetterTouchTool emoji. Tap Space to exit.
3. Click right FP, then ↑. The packet beginning `02 00 00 fe` requests two units of upward pointer movement. The pointer on your computer stays still.
4. Click the LCD to inspect the live frame, guest instruction count and frame number. Choose a sample bb percentage to send a line of example data through virtual USB serial. This returns the keyboard to the base layer. No bb account or activity is read.
5. Choose **Stop firmware** to discard all virtual device state. **Restart firmware** in the key guide cold boots another board.

## What executes

The browser compiles a WebAssembly build of [esp32sim](https://github.com/mikroverk/esp32sim/tree/09d6678441d15be65fe33c1a1f292c8996dc0d6a) in a dedicated worker. Its two Xtensa LX7 cores execute the ESP32-S3 guest instructions. Cold boot starts at the [Espressif ROM](https://github.com/espressif/esp-rom-elfs/releases/tag/20260528), loads the second-stage bootloader, reads the partition table and starts the [unchanged application](https://github.com/trieloff/knob1-layers/releases/tag/v0.2.25). Its SHA-256 is `6dac69763433f7c3beac5248586abed576119db65bad6879be50f0e8f4778054`. The build verifies it before inclusion and the browser test checks the same bytes inside the compiled module.

The emulated 16 MiB flash starts blank except for the toolchain bootloader at 0, the partition table at 0x8000 and the public application at 0x10000. It contains no vendor firmware dump, device backup, pairing data or persistent settings.

- [Board model](src/lib.rs) connects 78 contacts to six output rows and fourteen input columns. A register model supplies the I²C expander, quadrature encoder pins, a fixed 68% battery and both lighting controllers. SPI commands on the display bus produce 100 × 310 RGB565 frames.
- [Controller patch](usb-fifo.patch) adds the ESP32-S3 device FIFO paths used by TinyUSB to the upstream DWC2 model. The virtual USB host enumerates device 303a:0002, reads HID endpoint 0x81 and writes sample status to CDC endpoint 0x03. The patch covers this keyboard's transfers. It has not been validated as a general USB controller.
- [Browser worker](../src/board-worker.js) drives switch edges, including the shortcuts behind the layer buttons, and reads the two LED enable masks. The 3D model selects its illustrated legends and colors using the observed lighting pattern. The screen texture and enlarged preview come from SPI pixels. The [host UI](../src/firmware.js) decodes the last nonzero report and displays the wire bytes. It never injects keystrokes or moves the host pointer.
- Timing is approximate. A click latches left FP for one-handed use, holding it is momentary, and pointer double-clicks on B or / have a short grace period. The emulator advances through debounce, holds and redraws, then pauses when idle. Use hardware for latency or power measurements. Bluetooth, pairing, actual charging, deep sleep and the full macOS input stack are outside this model.

## Rebuild

The [checked-in module](../../docs/esp32s3.wasm.gz) is sufficient for ordinary site builds. Rebuilding the CPU requires Rust via rustup (tested with 1.99.1), Arduino CLI with Espressif's esp32 core **3.3.11**, curl, shasum, tar, gzip and patch. The build downloads pinned source, mask ROMs and the public firmware. Use the same Arduino setup as the [physical build](../../Knob1/README.md).

To test before publication, set `PUBLIC_LAYERS_APP` to the absolute path of the candidate application. The same SHA-256 check applies to both local and downloaded images.

From the repository root run

```sh
rustup target add wasm32-unknown-unknown
TEST_NATIVE=1 ./Knob1-3D/emulator/build.sh
./publish.sh
cd Knob1-3D
npm run test:firmware
```

The optional native smoke test checks the keyboard, Numpad and Emoji reports before the WebAssembly build. The Chrome test also exercises the mouse, buttons, dials, palette gesture, display pixels, sample serial feed and offline HTML. Both the online and offline tests open the normal entry point without a URL fragment. The [viewer guide](../README.md) explains how to rebuild the standalone file.

See [notices](NOTICE), [esp32sim license](LICENSE-esp32sim) and the [site credits](../../docs/licenses.txt).

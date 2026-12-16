#!/bin/sh
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
out=${OUTPUT_DIR:-build}
mkdir -p "$out"
paths="-ffile-prefix-map=$HOME=~ -ffile-prefix-map=$tmp=build -ffile-prefix-map=$PWD=Knob1"
# An optional local header keeps the private session token out of public builds.
extra=""
if [ -n "${KNOB_SESSION_HEADER:-}" ]; then
    test -f "$KNOB_SESSION_HEADER"
    extra=" -include \"$KNOB_SESSION_HEADER\""
fi
arduino-cli compile --fqbn 'esp32:esp32:esp32s3:USBMode=default,FlashMode=dio,FlashSize=16M,PSRAM=disabled' \
    --build-property "compiler.cpp.extra_flags=$paths$extra -include \"$PWD/startup.h\"" \
    --build-property "compiler.c.extra_flags=$paths -include \"$PWD/startup.h\"" \
    --build-property "compiler.c.elf.extra_flags=-Wl,--wrap=nvs_open,--wrap=nvs_flash_erase" \
    --build-path "$tmp" KnobUSB
nmtool=${XTENSA_NM:-$(find "$HOME/Library/Arduino15/packages/esp32/tools/esp-x32" -name xtensa-esp-elf-nm | head -1)}
"$nmtool" "$tmp/KnobUSB.ino.elf" > "$tmp/symbols"
grep -E ' T app_main$' "$tmp/symbols"
if grep -E ' T (initArduino|nvs_flash_erase)$' "$tmp/symbols"; then
    echo "Unexpected startup or NVS erasure in ELF" >&2
    exit 1
fi
esptool image-info "$tmp/KnobUSB.ino.bin" > "$tmp/manifest"
grep 'Chip ID:.*ESP32-S3' "$tmp/manifest"
grep 'Validation hash:.*(valid)' "$tmp/manifest"
cp "$tmp/KnobUSB.ino.bin" "$out/KnobUSB-experimental.app.bin"
cp "$tmp/manifest" "$out/image-info.txt"
(cd "$out" && shasum -a 256 KnobUSB-experimental.app.bin > SHA256SUMS)

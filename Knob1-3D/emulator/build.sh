#!/bin/sh
# Build the browser CPU and virtual board. No physical device commands.
set -eu
cd "$(dirname "$0")"
here=$PWD
app=KnobUSB-experimental.app.bin
# Before publishing, supply the public release candidate. Always require
# the pinned digest, including when building from a local file.
candidate=${PUBLIC_LAYERS_APP:-}
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
pin=09d6678441d15be65fe33c1a1f292c8996dc0d6a
mkdir -p "$work/sim/knob" "$work/compile"
cd "$work"
check() { printf '%s  %s\n' "$1" "$2" | shasum -a 256 -c -; }
curl -fsSL "https://codeload.github.com/mikroverk/esp32sim/tar.gz/$pin" -o source.tar.gz
check c366ba91ec2cd475c8b52a3d77c42f20c9a0ece32f8beea1044a8f58188ac812 source.tar.gz
tar xzf source.tar.gz -C sim --strip-components=1
(cd sim && patch -p1 < "$here/usb-fifo.patch")
cmp "$here/jit.mjs" sim/web/wasm/jit.mjs
sh sim/tools/fetch-rom-elfs.sh "$work/roms"
check c0ce0f338d1de1bdc6efbef1591779a2a42c1ab7d759d3c6ae8ae63a7dd34cfd roms/esp32s3_rev0_rom.elf
if [ -n "$candidate" ]; then
    cp "$candidate" "$app"
else
    curl -fsSL "https://github.com/trieloff/knob1-layers/releases/download/v0.2.24/$app" -o "$app"
fi
check d48d1796aa17353df1ea36fdfd2deafb54ea6a624d7ceb9f9ef6851f146a16c5 "$app"

# Arduino supplies the generic secondary bootloader and partition table.
# Discard the rebuilt application. Only the verified release above is embedded.
(
  cd "$here/../../Knob1"
  arduino-cli compile --fqbn 'esp32:esp32:esp32s3:USBMode=default,FlashMode=dio,FlashSize=16M,PSRAM=disabled' \
    --build-property "compiler.cpp.extra_flags=-include \"$PWD/startup.h\"" \
    --build-property "compiler.c.extra_flags=-include \"$PWD/startup.h\"" \
    --build-property "compiler.c.elf.extra_flags=-Wl,--wrap=nvs_open,--wrap=nvs_flash_erase" \
    --build-path "$work/compile" KnobUSB
)
check 15f88ae11793eddc5b7e1f770fba54b10a6f59809c14d7c51cfbf0db8d2fa3ca compile/KnobUSB.ino.bootloader.bin
check b113312b2fd59453ba55b572f12457cfacf4daa579a573ef232212ec3f362dcc compile/KnobUSB.ino.partitions.bin

cp -R "$here/Cargo.toml" "$here/Cargo.lock" "$here/src" sim/knob/
cd sim/knob
RUSTC=$(rustup which rustc)
cargo=$(rustup which cargo)
export RUSTC
export DYLD_FALLBACK_LIBRARY_PATH="$(dirname "$(dirname "$RUSTC")")/lib${DYLD_FALLBACK_LIBRARY_PATH:+:$DYLD_FALLBACK_LIBRARY_PATH}"
export RUSTFLAGS="--remap-path-prefix=$work=/build --remap-path-prefix=$HOME=/home --remap-path-prefix=/private$work=/build"
if [ "${TEST_NATIVE:-0}" = 1 ]; then "$cargo" run --locked --release; fi
export RUSTFLAGS="$RUSTFLAGS -Clink-arg=--export-table -Clink-arg=--growable-table -Cllvm-args=-inline-threshold=2000"
export CARGO_PROFILE_RELEASE_STRIP=symbols
"$cargo" build --locked --target wasm32-unknown-unknown --release --lib
gzip -9nc target/wasm32-unknown-unknown/release/knob.wasm > "$work/esp32s3.wasm.gz"
cp "$work/esp32s3.wasm.gz" "$here/../../docs/"

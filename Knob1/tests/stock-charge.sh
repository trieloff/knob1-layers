#!/bin/sh
# Offline, opt-in. Accept the release binary and the pinned esp32sim archive.
set -eu
if [ "$#" -lt 2 ] || [ "$#" -gt 3 ] || [ ! -f "$1" ] || [ ! -f "$2" ]; then
    echo "Usage: $0 firmware_0.6.0_merged.bin esp32sim.tar.gz [trace.json]" >&2
    exit 2
fi
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp "$1" "$work/firmware.bin"
cp "$2" "$work/sim.tar.gz"
cp "$(dirname "$0")/stock-charge.rs" "$work/main.rs"
if [ "$#" -eq 3 ]; then
    # Keep JSON parsing out of the offline Rust build. Pass numbers only.
    python3 - "$3" > "$work/trace.txt" <<'PY'
import json, re, sys
with open(sys.argv[1]) as stream:
    record = json.load(stream)
rows = record["samples"]
if record["enabled"] is not True or not 1 <= len(rows) <= 64:
    raise SystemExit("Expected a nonempty enabled charge trace")
previous = -1
for i, row in enumerate(rows):
    ms = int(row["ms"])
    if (ms <= previous or row["enabled"] != "1" or row["id"] != rows[0]["id"]
            or int(row["index"]) != i or int(row["count"]) != len(rows)):
        raise SystemExit("Inconsistent trace")
    previous = ms
    fields = [row[k] for k in ("flags", "phase", "prot", "amps", "avg")]
    if not all(re.fullmatch("[0-9a-f]{4}", value) for value in fields):
        raise SystemExit("Invalid register value")
    print(ms, *fields)
PY
fi
cd "$work"
shasum -a 256 -c - <<'HASHES'
30507e507ed151e21e736a9a582dbfa2f23d940c2bc489b67f40d7b7cd29d66d  firmware.bin
c366ba91ec2cd475c8b52a3d77c42f20c9a0ece32f8beea1044a8f58188ac812  sim.tar.gz
HASHES
mkdir sim
tar xzf sim.tar.gz -C sim --strip-components=1
cat > Cargo.toml <<'CARGO'
[package]
name = "stock-charge-replay"
version = "0.1.0"
edition = "2021"

[[bin]]
name = "replay"
path = "main.rs"

[dependencies]
xtensa-lx7 = { path = "sim/xtensa-lx7" }
CARGO
cargo run --offline --quiet

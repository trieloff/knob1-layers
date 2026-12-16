"""Application-only installer for the ANSI Knob.1 on stock 0.6.0. See INSTALL.md."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import tempfile
import time

import esptool as esp
from serial.tools import list_ports

BASE = 0x10000
SIZE = 0x1000000
STOCK_HASH = "30507e507ed151e21e736a9a582dbfa2f23d940c2bc489b67f40d7b7cd29d66d"
LAYERS_HASH = "6dac69763433f7c3beac5248586abed576119db65bad6879be50f0e8f4778054"


def check(ok, reason):
    if not ok:
        raise SystemExit(reason)


def image(path, expected):
    data = path.read_bytes()
    check(hashlib.sha256(data).hexdigest() == expected, f"Unexpected SHA-256 for {path.name}")
    return data


def request(method):
    data = json.dumps(dict(id=1, method=method, params={}), separators=(",", ":")).encode()
    check(len(data) <= 61, "Unexpected request length")
    return (bytes([6, 2, len(data)]) + data).ljust(64, b"\0")


def loader():
    # The stock vendor interface has a different product ID on ISO and F1.
    import hid
    paths = {i["path"] for i in hid.enumerate(0x303a, 0x8296) if i["usage_page"] == 0xff00}
    check(len(paths) == 1, "Expected exactly one stock ANSI Knob.1 vendor interface")
    dev = hid.device()
    dev.open_path(paths.pop())
    try:
        dev.write(request("sys.version"))
        data = bytearray()
        deadline = time.monotonic() + 3
        while time.monotonic() < deadline:
            report = bytes(dev.read(64, 250))
            if report[:1] == b"\x06":
                report = report[1:]
            if len(report) < 2 or report[0] != 2 or report[1] > 61:
                continue
            data += report[2:2 + report[1]]
            try:
                reply = json.loads(data.strip(b"\0"))
            except ValueError:
                continue
            if reply.get("id", reply.get("i")) == 1 and "result" in reply:
                check("0.6.0" in str(reply["result"]), "Expected stock version 0.6.0")
                dev.write(request("sys.bootloader"))
                print("Requested the USB loader. Run ports to identify the new port.")
                return
            data.clear()
        raise SystemExit("No stock version reply. Quit Input and check USB.")
    finally:
        dev.close()


def ports():
    return [p.device for p in list_ports.comports() if (p.vid, p.pid) == (0x303a, 0x1001)]


def matches(chip, address, data):
    return chip.flash_md5sum(address, len(data)).lower() == hashlib.md5(data).hexdigest()


def validate_snapshot(data, stock):
    check(len(data) == SIZE and data[:0x9000] == stock[:0x9000]
          and data[BASE:len(stock)] == stock[BASE:], "Expected a full stock backup")


def backup(chip, root, mac, stock):
    print("Reading and verifying the full 16 MiB. Keep USB connected.", flush=True)
    data = esp.read_flash(chip, 0, SIZE, no_progress=True)
    validate_snapshot(data, stock)
    check(matches(chip, 0, data), "Backup read-back mismatch")
    root.mkdir(mode=0o700, parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=root, delete=False) as f:
        f.write(data)
        f.flush()
        os.fsync(f.fileno())
    path = root / (mac + ".private.bin")
    Path(f.name).replace(path)
    check(path.read_bytes() == data, "Backup file verification failed")
    path.with_suffix(".sha256").write_text(hashlib.sha256(data).hexdigest() + "\n")
    print("Verified private backup in", root)


def operation(chip, mac, action, root, stock, layers):
    check(matches(chip, 0, stock[:0x9000]), "Stock loader or partition table mismatch")
    original = stock[BASE:]
    if action == "restore":
        path = root / (mac + ".private.bin")
        validate_snapshot(image(path, path.with_suffix(".sha256").read_text().strip()), stock)
        target = original
    else:
        check(matches(chip, BASE, original), "This is not the expected stock 0.6.0 application")
        if action == "check":
            print("Stock Knob.1 image matched. No flash write.")
            return
        check(action == "install" and layers[:1] == b"\xe9" and len(layers) <= len(original),
              "Invalid action or app size")
        check(not (root / (mac + ".private.bin")).exists(), "Backup exists. Use a new --backup-dir.")
        backup(chip, root, mac, stock)
        target = layers
    print("Writing application only. Keep USB connected.", flush=True)
    esp.write_flash(chip, [(BASE, target)], erase_all=False, compress=True, no_progress=True)
    check(matches(chip, BASE, target) and matches(chip, 0, stock[:0x9000]),
          "Verification failed. Keep the loader connected and use restore.")
    print("Application and boot area verified. Restarting.")
    esp.reset_chip(chip)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["ports", "loader", "check", "install", "restore"])
    parser.add_argument("--port", help="Exact USB ROM serial port identified by disconnect/reconnect")
    parser.add_argument("--stock", type=Path, default=Path("firmware_0.6.0_merged.bin"))
    parser.add_argument("--app", type=Path, default=Path("KnobUSB-experimental.app.bin"))
    parser.add_argument("--backup-dir", type=Path, default=Path.home() / "Knob1-private-backup")
    args = parser.parse_args()
    if args.action == "ports":
        print("\n".join(ports()) or "No Espressif USB loader found.")
        return
    if args.action == "loader":
        loader()
        return
    check(args.port and args.port in ports(), "Specify a connected USB loader with --port")
    stock = image(args.stock, STOCK_HASH)
    layers = image(args.app, LAYERS_HASH) if args.action != "restore" else None
    with esp.detect_chip(args.port, connect_attempts=3) as rom:
        check(rom.CHIP_NAME == "ESP32-S3", "Unexpected chip")
        mac = bytes(rom.read_mac()).hex()
        chip = esp.run_stub(rom)
        esp.attach_flash(chip)
        check(esp.detect_flash_size(chip) == "16MB", "Expected a 16 MB flash chip")
        operation(chip, mac, args.action, args.backup_dir, stock, layers)


if __name__ == "__main__":
    os.umask(0o077)
    main()

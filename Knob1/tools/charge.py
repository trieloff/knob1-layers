"""Read Knob.1 temperatures or supervise one opted-in USB charge. No automatic retries."""
import argparse
from getpass import getpass
import json
import re
import secrets
import sys
import time
from pathlib import Path

import serial
from serial.tools import list_ports

CURRENT = b"KnobUSB 0.2.25 "
TRACE_FIRMWARE = (b"KnobUSB 0.2.23 ", b"KnobUSB 0.2.24 ", CURRENT)


def require(ok, message):
    if not ok:
        raise RuntimeError(message)


def device(serial_number):
    ports = [p for p in list_ports.comports()
             if (p.vid, p.pid) == (0x303a, 2)
             and (serial_number is None or p.serial_number == serial_number)
             and p.product == "Knob USB development keyboard"
             and p.manufacturer == "Local prototype"
             and p.device.startswith("/dev/cu.usbmodem")]
    require(len(ports) == 1, "Connect one Layers keyboard in USB mode or select it with --serial")
    return ports[0].device


def query(port, command=b"?", prefix=(b"KnobUSB 0.2.21 ", b"KnobUSB 0.2.22 ", *TRACE_FIRMWARE)):
    port.write(command)
    line = port.readline()
    require(line.startswith(prefix) and line.endswith(b"\n"), "Missing or unexpected firmware response")
    return dict(item.split("=", 1) for item in line.decode().split() if "=" in item)


def power(port):
    words = query(port, b"@POWER\n", b"Power port=")
    return {k: int(v, 16) for k, v in words.items()}


def signed(raw):
    return (raw ^ 32768) - 32768


def protection(raw):
    return ",".join(name for bit, name in ((0x4000, "hot"), (0x2000, "full"), (0x1000, "cold"))
                    if raw & bit) or "clear"


def read_trace(port):
    """Fetch one frozen series. Never send a start, heartbeat, or stop."""
    status = query(port, prefix=TRACE_FIRMWARE)
    require(status["charge"] in ("disabled", "stopped", "done", "fault"), "Trace still recording")
    points = []
    for index in range(64):
        row = query(port, f"@TRACE {index:02d}\n".encode(), b"Trace ")
        require("busy" not in row, "Trace unavailable until shutdown finishes")
        require(row.get("index") == str(index), "Unexpected trace index")
        if index == 0:
            count = int(row["count"])
            require(0 <= count <= 64 and row.get("enabled") in ("0", "1"), "Invalid trace header")
            header = {k: row[k] for k in ("id", "enabled", "count")}
            if not count:
                break
        require(all(row.get(k) == v for k, v in header.items()), "Trace changed during download")
        require(row.get("ms", "").isdigit() and
                (not points or int(row["ms"]) > int(points[-1]["ms"])), "Invalid trace time")
        fields = "amps avg term cv cc cell soc temp die input flags phase source status prot fprot"
        require(all(re.fullmatch("[0-9a-f]{4}", row.get(k, "")) for k in fields.split()),
                "Incomplete trace reading")
        points.append(row)
        if len(points) == count:
            break
    return {"charge": status["charge"], "why": status["why"], "limit": status["hostLimit"],
            "enabled": header["enabled"] == "1", "samples": points}


def export_trace(port, path=None):
    result = read_trace(port)
    points = result["samples"]
    if path:
        with path.open("x") as stream:
            json.dump(result, stream, indent=2)
            stream.write("\n")
        print(f"Saved {len(points)} readings to {path}", flush=True)
    if not points:
        print("No complete readings captured.", flush=True)
        return
    last = points[-1]
    current = [signed(int(p["amps"], 16)) * 5 / 32 for p in points]
    span = int(last["ms"]) - int(points[0]["ms"])
    print(f'{len(points)} readings over {span / 1000:.3f} s  enabled={result["enabled"]}  '
          f'battery {min(current):.3f} to {max(current):.3f} mA  '
          f'last ProtStatus {last["prot"]} ({protection(int(last["prot"], 16))})', flush=True)


def show(w):
    amps = signed(w["01c"]) * 5 / 32
    extra = ""
    if "03a" in w and "0d7" in w:
        extra = (f'  avg {signed(w["01d"])*5/32:.2f} mA  phase {w["0d7"]:04x}'
                 f'  ProtStatus {w["03a"]:04x} ({protection(w["03a"])})')
    print(f'{w["007"]/256:.2f}%  {w["01a"]*5/64:.0f} mV  {amps:+.1f} mA  '
          f'chip {signed(w["034"])/256:.1f} °C  CV {w["02a"]:04x}{extra}', flush=True)


def temperatures(port, samples):
    """Read live registers only. Never supply a heartbeat or clear a fault."""
    for index in range(samples):
        if index:
            time.sleep(2)
        status = query(port)
        w = power(port)
        require(w["021"] == 0x5030, "Unexpected charger identity")
        # MAX77972 nADCCfg.ThEn (bit 4). Even a selected external source
        # would not tell us whether the sensor is physically on the cell.
        source = "unverified" if w["1c9"] & 0x10 else "charger die"
        print(f'{time.strftime("%Y-%m-%d %H:%M:%S %z")}  {status["charge"]}  '
              f'reason {status["why"]}  Temp source {source}  cell temperature unavailable  '
              f'AvgCurrent {signed(w["01d"])*5/32:+.1f} mA', end="  ")
        show(w)


def inhibited(w):
    require(w["021"] == 0x5030 and not w["port"] & 4 and w["0d6"] & 1,
            "Cannot verify the charge enable pin is low and charging inhibited")
    require(w["0d0"] == 0x8e05 and w["02a"] == 0xd200 and w["1cc"] == 0x5505, "Charger configuration did not restore")
    require(abs(signed(w["01c"])) <= 320, "Current has not settled")


def verify_stop(port):
    port.write(b"@STOP\n")
    time.sleep(2)
    status = query(port)
    w = power(port)
    show(w)
    require(status["charge"] not in ("checking", "trial", "charging"), "Charger did not stop")
    inhibited(w)
    print("Charge inhibited and original settings verified.", flush=True)


def probe(port, token, target=80):
    require(target in (80, 90), "Unsupported charge limit")
    status = query(port, prefix=TRACE_FIRMWARE)
    require(status["charge"] == "disabled" and status["wired"] == "1"
            and status["inputs"] == "1" and status["lcd"] == "1", "USB keyboard is not idle")
    initial = power(port)
    show(initial)
    inhibited(initial)
    require(not initial["03a"] & 0x7000, "Charger protection flag or full battery")
    require(initial["007"] < target * 256 and initial["01a"] < 52480, "Already at a charge limit")
    if status["pre"] == "-1":
        port.write((b"@PROBE90 " if target == 90 else b"@PROBE ") + token + b"\n")
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            time.sleep(.5)
            status = query(port)
            if int(status["pre"]) >= 0:
                break
            show(power(port))
        time.sleep(2)  # let the gauge recompute the stock voltage
    require(status["pre"] == "0" and status["charge"] == "disabled",
            "Inhibited test failed or unavailable, result " + status["pre"])
    require(status["hostLimit"] == str(target), "Probed charge limit differs from requested limit")
    inhibited(power(port))
    print(f"Inhibited settings test passed. Session limit {target}%.", flush=True)


def report_stop(port, status):
    reason = status["why"]
    if reason in ("14", "21"):
        data = query(port, b"@SAMPLE\n", b"Sample ms=")
        amps = signed(int(data["amps"], 16)) * 5 / 32
        avg = signed(int(data["avg"], 16)) * 5 / 32
        term = int(data["term"], 16) * 5 / 32
        step = (int(data["fprot"], 16) >> 7) & 7
        print(f'Saved decision at {int(data["ms"])/1000:.1f} s  '
              f'{amps:.3f} mA  average {avg:.3f} mA  threshold {term:g} mA  '
              f'step {step}  phase {data["phase"]}  FProtStat {data["fprot"]}', flush=True)
        if reason == "14" and 0 < amps < 10 and avg >= term:
            print("Current fell below 10 mA while the average was still at or above "
                  f"{term:g} mA. The taper conditions were not met.", flush=True)
    if status["charge"] == "fault":
        detail = {"5": "temperature or thermal protection flag",
                  "14": "low current without confirmed taper",
                  "20": "charger sampling deadline missed"}.get(reason, "check the board")
        raise RuntimeError(f"Charging fault {reason} — {detail}")
    if reason == "21":
        print("Taper stop. The gauge may be below the selected ceiling.", flush=True)


def supervise(port, token, target=80, trace_path=None):
    require(target in (80, 90), "Unsupported charge limit")
    start = time.monotonic()
    try:
        port.write((b"@BEGIN90 " if target == 90 else b"@BEGIN ") + token + b"\n")
        previous = None
        while True:
            time.sleep(1)
            elapsed = time.monotonic() - start
            status = query(port)
            require(status["hostLimit"] == str(target), "Charge limit mismatch")
            state = status["charge"]
            if state != previous or int(elapsed) % 10 == 0:
                print(f'{elapsed:.0f}s  {state}  reason {status["why"]}  remaining {status["left"]}', flush=True)
                previous = state
            if state in ("done", "stopped", "fault"):
                break
            require(state in ("checking", "trial", "charging") and status["wired"] == "1"
                    and status["lcd"] == "1" and elapsed < 3610, "Session missing or expired")
            port.write(b"@PULSE " + token + b"\n")
            if int(elapsed) % 10 == 0:
                show(power(port))
    finally:
        verify_stop(port)
    # Retrieve the buffer only after verifying that the gate is low. Leave
    # the original fault visible even if a diagnostic request fails.
    try:
        export_trace(port, trace_path)
    finally:
        report_stop(port, status)


def authorize(port, target):
    """Request a single short-lived grant. The six digits are never read from USB."""
    require(target in (80, 90), "Unsupported charge limit")
    status = query(port, prefix=CURRENT)
    require(status.get("hostAuth") == "code" and status["charge"] == "disabled"
            and status["wired"] == status["inputs"] == status["lcd"] == "1",
            "Expected an idle USB keyboard running the public 0.2.25 release")
    require(status["pre"] == "-1" or (status["pre"] == "0" and status["hostLimit"] == str(target)),
            "Prior check failed or used a different ceiling")
    token = secrets.token_hex(16).encode()
    answer = query(port, f"@ASK{target} ".encode() + token + b"\n", b"Confirm ")
    require(answer.get("limit") == str(target), "Confirmation unavailable. Check USB mode and the display.")
    try:
        print("Stay with the keyboard on a hard surface. The sensor measures the charger chip only.\n"
              "Continue only if the keyboard is cool and undamaged. Press Control+C to cancel.", flush=True)
        code = getpass(f"Enter the six digits on the Knob.1 showing {target}% within 60 seconds: ")
        require(re.fullmatch(r"[0-9]{6}", code), "Expected six digits")
        result = query(port, b"@CONFIRM " + code.encode() + b" " + token + b"\n", b"Approved ")
        require(result.get("limit") == str(target), "Code rejected, cancelled or expired")
        return token
    except BaseException:
        port.write(b"@STOP\n")
        raise


def run_session(port, args):
    if args.header:
        require(args.header.is_file(), "Expected the private build header")
        match = re.fullmatch(rb'#define KNOB_SESSION_TOKEN "([a-f0-9]{32})"', args.header.read_bytes().strip())
        require(match, "Invalid local build header")
        token = match.group(1)
    else:
        require(sys.stdin.isatty(), "Run in an interactive terminal to confirm on the keyboard")
        token = authorize(port, args.target)
    try:
        probe(port, token, args.target)
    except BaseException:
        port.write(b"@STOP\n")
        raise
    if args.action == "supervise":
        supervise(port, token, args.target, args.trace)
    elif not args.header:
        port.write(b"@STOP\n")  # Revoke the grant after a probe-only request.


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["temperature", "probe", "supervise", "stop", "trace"])
    parser.add_argument("--trace", type=Path, help="New JSON file for the frozen history")
    parser.add_argument("--samples", type=int, help="Temperature readings, two seconds apart (1–300)")
    parser.add_argument("--serial", help="USB serial number, required if multiple Layers boards are connected")
    parser.add_argument("--header", type=Path, help="Private header from the local build")
    parser.add_argument("--target", type=int, choices=(80, 90), default=80,
                        help="Reported charge ceiling for this session (default 80%%)")
    args = parser.parse_args()
    if args.trace and (args.action not in ("trace", "supervise") or args.trace.exists()
                       or not args.trace.parent.is_dir()):
        parser.error("--trace requires a new output file and the trace or supervise action")
    if args.samples is not None and (args.action != "temperature" or not 1 <= args.samples <= 300):
        parser.error("--samples requires temperature mode and a count from 1 to 300")
    with serial.Serial(device(args.serial), 115200, timeout=1, write_timeout=.5, exclusive=True) as port:
        if args.action == "trace":
            export_trace(port, args.trace)
            return
        if args.action == "temperature":
            temperatures(port, args.samples or 1)
            return
        if args.action == "stop":
            query(port)
            verify_stop(port)
            return
        run_session(port, args)


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit("Interrupted. Check that the charge countdown has stopped.")
    except (RuntimeError, serial.SerialException) as error:
        sys.exit(str(error))

"""Simulated USB link for the local charge supervisor. No hardware access."""
from contextlib import redirect_stdout
from io import StringIO
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import charge

TOKEN = b"a"*32


class Port:
    def __init__(self):
        self.commands = []
        self.pre = -1
        self.state = "disabled"
        self.limit = 80
        self.soc = 0x21f2
        self.adc = 0
        self.reason = 0
        self.version = "0.2.25"
        self.requested = 0
        self.prot = 0
        self.trace_count = 2
        self.corrupt = None
        self.bad_probe = self.disconnect = False

    def write(self, data):
        self.commands.append(data)
        if data in (b"@PROBE " + TOKEN + b"\n", b"@PROBE90 " + TOKEN + b"\n"):
            self.limit = 90 if data.startswith(b"@PROBE90 ") else 80
            self.pre = 19 if self.bad_probe else 0
        begin = b"@BEGIN90 " if self.limit == 90 else b"@BEGIN "
        if data == begin + TOKEN + b"\n" and self.pre == 0:
            self.state = "checking"
        if data == b"@PULSE " + TOKEN + b"\n":
            end = "fault" if self.reason == 14 else "done"
            self.state = {"checking":"trial", "trial":"charging", "charging":end}[self.state]
        if data == b"@STOP\n" and self.state in ("checking", "trial", "charging"):
            self.state = "stopped"

    def readline(self):
        if self.commands[-1].startswith(b"@ASK"):
            self.requested = int(self.commands[-1][4:6])
            return f"Confirm limit={self.requested}\n".encode()
        if self.commands[-1].startswith(b"@CONFIRM "):
            valid = self.commands[-1] == b"@CONFIRM 123456 " + TOKEN + b"\n"
            return f"Approved limit={self.requested if valid else 0}\n".encode()
        if self.commands[-1].startswith(b"@TRACE "):
            i = int(self.commands[-1][7:])
            if self.corrupt == "busy":
                return b"Trace busy=1\n"
            row = (f"Trace id=3 count={self.trace_count} index={i} enabled=1 ms={413025+i*250} "
                   f"amps={'0029' if i else '02d3'} avg=02b1 term=0280 cv=ca80 cc=1a40 "
                   "cell=c9fe soc=5440 temp=1bce die=1bce input=0405 flags=dd60 phase=3200 "
                   f"source=223b status=0000 fprot=0600 prot={self.prot:04x}\n")
            if i and self.corrupt:
                row = row.replace(*self.corrupt)
            return row.encode()
        if self.commands[-1] == b"@SAMPLE\n":
            if self.reason == 14:
                return b"Sample ms=413275 phase=3200 amps=0029 avg=02b1 term=0280 fprot=0600 soc=5440\n"
            return b"Sample ms=1227826 phase=3200 amps=003c avg=027f term=0280 fprot=0200\n"
        if self.commands[-1] == b"@POWER\n":
            return (f"Power port=d8 021=5030 007={self.soc:04x} 01a=be1e 034=18d9 "
                    f"01c=0000 01d=ffc0 03a={self.prot:04x} 0d6=c161 0d0=8e05 02a=d200 1cc=5505 1c9={self.adc:04x}\n").encode()
        if self.disconnect and self.state == "trial":
            return b""
        return (f"KnobUSB {self.version} charge={self.state} why={self.reason} left=1 pre={self.pre} hostLimit={self.limit} "
                "wired=1 inputs=1 lcd=1 hostAuth=code\n").encode()


@patch.object(charge.time, "sleep", return_value=None)
class TestHost(unittest.TestCase):
    def public(self, p, code, target=80, action="supervise"):
        args = SimpleNamespace(action=action, header=None, target=target, trace=None)
        with patch.object(charge.secrets, "token_hex", return_value=TOKEN.decode()), \
                patch.object(charge, "getpass", side_effect=[code]), \
                patch.object(charge.sys.stdin, "isatty", return_value=True), redirect_stdout(StringIO()):
            charge.run_session(p, args)

    def test_public_session(self, _):
        for target in (80, 90):
            p = Port()
            self.public(p, "123456", target)
            self.assertEqual(p.commands[1], f"@ASK{target} ".encode() + TOKEN + b"\n")
            self.assertEqual(p.limit, target)
            self.assertEqual(p.state, "done")
            self.assertEqual(sum(cmd.startswith(b"@BEGIN") for cmd in p.commands), 1)
            self.assertEqual(p.commands.count(b"@STOP\n"), 1)

    def test_public_rejection(self, _):
        for code in ("", "123", "000000", "１２３４５６", "123456\n", KeyboardInterrupt()):
            p = Port()
            with self.assertRaises((RuntimeError, KeyboardInterrupt)):
                self.public(p, code)
            self.assertEqual(p.commands[-1], b"@STOP\n")
            self.assertFalse(any(c.startswith((b"@PROBE", b"@BEGIN", b"@PULSE")) for c in p.commands))
        p = Port()
        p.version = "0.2.24"
        with self.assertRaises(RuntimeError):
            self.public(p, "123456")
        self.assertEqual(p.commands, [b"?"])

    def test_public_probe_only(self, _):
        p = Port()
        self.public(p, "123456", 90, action="probe")
        self.assertEqual(p.commands[-1], b"@STOP\n")
        self.assertFalse(any(c.startswith(b"@BEGIN") for c in p.commands))
        p.bad_probe = True
        p.pre = -1
        with self.assertRaises(RuntimeError):
            self.public(p, "123456", 90)
        self.assertEqual(p.commands[-1], b"@STOP\n")

    def test_ambiguous_device(self, _):
        devices = [SimpleNamespace(vid=0x303a, pid=2, serial_number=s,
                                   product="Knob USB development keyboard",
                                   manufacturer="Local prototype", device="/dev/cu.usbmodem"+s)
                   for s in ("A", "B")]
        with patch.object(charge.list_ports, "comports", return_value=devices):
            with self.assertRaises(RuntimeError):
                charge.device(None)
            self.assertEqual(charge.device("B"), devices[1].device)
            devices.pop()
            self.assertEqual(charge.device(None), devices[0].device)

    def test_trace_read_only(self, _):
        p = Port()
        p.state, p.reason, p.prot = "fault", 5, 0x4000
        with TemporaryDirectory() as tmp, redirect_stdout(StringIO()) as out:
            path = Path(tmp) / "trace.json"
            charge.export_trace(p, path)
            self.assertEqual(p.commands, [b"?", b"@TRACE 00\n", b"@TRACE 01\n"])
            result = json.loads(path.read_text())
            self.assertTrue(result["enabled"])
            self.assertEqual(result["why"], "5")
            self.assertEqual(result["samples"][-1]["ms"], "413275")
            self.assertIn("ProtStatus 4000 (hot)", out.getvalue())
            with self.assertRaises(FileExistsError):
                charge.export_trace(p, path)
        p.trace_count = 0
        self.assertEqual(charge.read_trace(p)["samples"], [])
        p.trace_count = 64
        self.assertEqual(len(charge.read_trace(p)["samples"]), 64)
        self.assertEqual(p.commands[-1], b"@TRACE 63\n")

    def test_bad_trace(self, _):
        for corruption in ("busy", ("prot=0000", ""), ("id=3", "id=4"), ("count=2","count=1"),
                           ("ms=413275", "ms=413025"), ("index=1", "index=0")):
            p = Port()
            p.corrupt = corruption
            with self.assertRaises(RuntimeError):
                charge.read_trace(p)
        p = Port()
        p.state = "trial"
        with self.assertRaises(RuntimeError):
            charge.read_trace(p)
        self.assertEqual(p.commands, [b"?"])

    def test_protection(self, _):
        for prot in (0x1000, 0x2000, 0x4000):
            p = Port()
            p.prot = prot
            with self.assertRaisesRegex(RuntimeError, "protection"):
                charge.probe(p, TOKEN)
            self.assertEqual(p.commands, [b"?", b"@POWER\n"])

    def test_trace_failure_after_safe_stop(self, _):
        p = Port()
        p.reason = 14
        p.corrupt = "busy"
        charge.probe(p, TOKEN)
        with self.assertRaisesRegex(RuntimeError, "Charging fault 14"):
            charge.supervise(p, TOKEN)
        self.assertEqual(p.commands[-6:], [b"@STOP\n", b"?", b"@POWER\n", b"?", b"@TRACE 00\n", b"@SAMPLE\n"])

    def test_live_low_current_stop(self, _):
        p = Port()
        p.reason = 14
        with redirect_stdout(StringIO()) as out:
            charge.probe(p, TOKEN, 90)
            with self.assertRaisesRegex(RuntimeError, "Charging fault 14"):
                charge.supervise(p, TOKEN, 90)
        self.assertIn("6.406 mA  average 107.656 mA  threshold 100 mA  step 4", out.getvalue())
        self.assertIn("taper conditions were not met", out.getvalue())
        self.assertNotIn("Taper stop.", out.getvalue())
        self.assertEqual(p.commands.count(b"@BEGIN90 " + TOKEN + b"\n"), 1)
        self.assertEqual(p.commands[-7:], [b"@STOP\n", b"?", b"@POWER\n", b"?", b"@TRACE 00\n", b"@TRACE 01\n", b"@SAMPLE\n"])

    def test_taper(self, _):
        p = Port()
        p.reason = 21
        with redirect_stdout(StringIO()) as out:
            charge.probe(p, TOKEN, 90)
            charge.supervise(p, TOKEN, 90)
        self.assertIn("Taper stop", out.getvalue())
        self.assertIn("9.375 mA  average 99.844 mA  threshold 100 mA  step 4", out.getvalue())
        self.assertEqual(p.commands[-3:], [b"@TRACE 00\n", b"@TRACE 01\n", b"@SAMPLE\n"])

    def test_distinct_faults(self, _):
        for reason, description in (("14", "low current"), ("20", "sampling deadline")):
            with self.assertRaisesRegex(RuntimeError, description):
                charge.report_stop(Port(), {"why": reason, "charge": "fault"})

    def test_old_firmware_read_only(self, _):
        for version in ("0.2.21", "0.2.22"):
            p = Port()
            p.version = version
            charge.temperatures(p, 1)
            with self.assertRaises(RuntimeError):
                charge.probe(p, TOKEN, 90)
            self.assertEqual(p.commands, [b"?", b"@POWER\n", b"?"])

    def test_temperature_does_not_change_fault(self, sleep):
        p = Port()
        p.state = "fault"
        with redirect_stdout(StringIO()) as out:
            charge.temperatures(p, 2)
        self.assertEqual(p.commands, [b"?", b"@POWER\n"] * 2)
        self.assertEqual(p.state, "fault")
        sleep.assert_called_once_with(2)
        self.assertEqual(out.getvalue().count("Temp source charger die"), 2)
        self.assertIn("cell temperature unavailable", out.getvalue())
        self.assertIn("AvgCurrent -10.0 mA", out.getvalue())
        self.assertIn("chip 24.8 °C", out.getvalue())

    def test_unverified_sensor(self, _):
        p = Port()
        p.adc = 0x10
        with redirect_stdout(StringIO()) as out:
            charge.temperatures(p, 1)
        self.assertIn("Temp source unverified", out.getvalue())
        self.assertIn("cell temperature unavailable", out.getvalue())
        self.assertEqual(p.commands, [b"?", b"@POWER\n"])

    def test_inhibited(self, _):
        for version in ("0.2.23", "0.2.24"):
            p = Port()
            p.version = version
            charge.probe(p, TOKEN)
            self.assertEqual(p.state, "disabled")
            self.assertFalse(any(c.startswith(b"@BEGIN") for c in p.commands))

    def test_bad_probe(self, _):
        p = Port()
        p.bad_probe = True
        with self.assertRaises(RuntimeError):
            charge.probe(p, TOKEN)
        self.assertEqual(p.state, "disabled")

    def test_single_start(self, _):
        p = Port()
        charge.probe(p, TOKEN)
        charge.supervise(p, TOKEN)
        self.assertEqual(sum(c.startswith(b"@BEGIN") for c in p.commands), 1)
        self.assertEqual(sum(c.startswith(b"@PULSE") for c in p.commands), 3)
        self.assertEqual(p.commands[-6:], [b"@STOP\n", b"?", b"@POWER\n", b"?", b"@TRACE 00\n", b"@TRACE 01\n"])

    def test_partial_response(self, _):
        p = Port()
        p.disconnect = True
        charge.probe(p, TOKEN)
        with self.assertRaises(RuntimeError):
            charge.supervise(p, TOKEN)
        self.assertEqual(p.state, "stopped")

    def test_explicit_limit(self, _):
        p = Port()
        p.soc = 85 * 256
        with self.assertRaises(RuntimeError):
            charge.probe(p, TOKEN)
        charge.probe(p, TOKEN, 90)
        charge.supervise(p, TOKEN, 90)
        self.assertEqual(p.commands.count(b"@BEGIN90 " + TOKEN + b"\n"), 1)
        self.assertEqual(p.state, "done")

    def test_no_limit_upgrade_after_probe(self, _):
        p = Port()
        charge.probe(p, TOKEN)
        with self.assertRaises(RuntimeError):
            charge.probe(p, TOKEN, 90)
        self.assertFalse(any(c.startswith(b"@BEGIN") for c in p.commands))

    def test_reject_full_or_invalid(self, _):
        for target in (90, 91):
            p = Port()
            p.soc = 90 * 256
            with self.assertRaises(RuntimeError):
                charge.probe(p, TOKEN, target)
            self.assertFalse(any(c.startswith(b"@PROBE") for c in p.commands))


if __name__ == "__main__":
    unittest.main()

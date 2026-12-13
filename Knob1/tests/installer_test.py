"""Simulate install and recovery without opening any serial port."""
import hashlib
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import installer as fw


class Flash:
    def __init__(self):
        self.data = bytearray(b"\xff" * fw.SIZE)
        self.writes = []

    def flash_md5sum(self, addr, n):
        return hashlib.md5(self.data[addr:addr+n]).hexdigest()


class Install(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.chip = Flash()
        self.stock = b"a"*0x9000 + b"\xff"*0x7000 + b"stock"*10000
        self.chip.data[:len(self.stock)] = self.stock
        self.app = b"\xe9" + bytes(39000)
        self.chip.data[0x810000] = 4
        self.chip.data[0x830000] = 5

    def execute(self, action):
        def write(chip, chunks, **options):
            self.assertFalse(options["erase_all"])
            for start, data in chunks:
                self.assertEqual(start, 0x10000)
                chip.data[start:start+len(data)] = data
                chip.writes.append(start)

        with patch.object(fw.esp, "read_flash", lambda chip, a, n, **kw: bytes(chip.data[a:a+n])), \
                patch.object(fw.esp, "write_flash", write), patch.object(fw.esp, "reset_chip"):
            fw.operation(self.chip, "fixture", action, self.root, self.stock, self.app)

    def test_roundtrip(self):
        initial = bytes(self.chip.data)
        self.execute("check")
        self.assertEqual([], self.chip.writes)
        self.execute("install")
        self.assertEqual((self.root / "fixture.private.bin").read_bytes(), initial)
        self.assertEqual(self.chip.data[fw.BASE:fw.BASE+len(self.app)], self.app)
        self.assertEqual(self.chip.data[0x810000:], initial[0x810000:])
        self.execute("restore")
        self.assertEqual(self.chip.data, initial)
        with self.assertRaises(SystemExit):
            self.execute("install")
        self.assertEqual([fw.BASE, fw.BASE], self.chip.writes)

    def test_stop_before_write(self):
        for addr in [0x100, 0x8000, 0x10000]:
            self.chip.data[addr] ^= 1
            with self.assertRaises(SystemExit):
                self.execute("install")
            self.chip.data[addr] ^= 1
        self.assertEqual([], self.chip.writes)

    def test_reports(self):
        for name in ("sys.version", "sys.bootloader"):
            report = fw.request(name)
            self.assertEqual(len(report), 64)
            self.assertEqual(report[:2], b"\x06\x02")
            self.assertEqual(len(report.rstrip(b"\0")), 3+report[2])


if __name__ == "__main__":
    unittest.main()

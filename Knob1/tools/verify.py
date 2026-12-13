"""Cross-check the prototype with the exact Knob v0.6.0 and optional Oryx source ZIP."""
import hashlib
import json
from pathlib import Path
import re
import os
import struct
import subprocess
import sys
import tempfile
import zipfile

root = Path(__file__).resolve().parents[1]
image = Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(image).hexdigest() == "30507e507ed151e21e736a9a582dbfa2f23d940c2bc489b67f40d7b7cd29d66d"
# IROM is mapped at 0x42000020 from file offset 0xf0020 in this image.
assert struct.unpack_from("<6H",image,0xf03a4)==(3000,100,4200,1050,3200,3880)
print("PASS: factory capacity, termination, voltage, current, empty and recovery settings")
sketch = (root / "KnobUSB/KnobUSB.ino").read_text()
# Table offsets from uygar/unofficial-worklouder, Knob hardware notes.
for name, offset, n in [("rowPins", 0x8ea04, 6), ("colPins", 0x8ea0c, 14)]:
    declaration = sketch.split(name + "[] = {")[1].split("}")[0]
    pins = bytes(map(int, declaration.split(",")))
    assert pins == image[offset:offset+n], name
assert int.from_bytes(image[0xf0c0c:0xf0c10],"little") == 0x3e4f
panel=(root/"KnobUSB/Panel.h").read_text()
assert "dc=GPIO_NUM_38,rst=GPIO_NUM_39" in panel and "dev.spics_io_num=40" in panel
assert "sclk_io_num=36" in panel and "mosi_io_num=35" in panel and "light.gpio_num=2" in panel
assert struct.unpack_from("16b",image,0xe5cd8)==(0,1,-1,0,-1,0,0,1,1,0,0,-1,0,-1,1,0)
print("PASS: display pin assignment and stock encoder transition bytes")
print("PASS: official release hash, row and column GPIO numbers, bottom row mask")
# Compare the compiled map against the original id grid, removing ISO's extra
# key and expanding the compressed last row into physical matrix columns.
leds = dict(struct.iter_unpack("<II", image[0x4c350:0x4c350+79*8]))
grid = [list(struct.unpack_from("<15I", image, 0x4c1e4+60*r)) for r in range(6)]
ansi = [r[:14] for r in grid[:3]] + [grid[3][:13]+[None], grid[4][:1]+grid[4][2:14]+[None]]
ansi.append(grid[5][:4]+[None,None,32,None,None]+grid[5][10:])
expected = [leds.get(i,-1) for row in ansi for i in row]
with tempfile.TemporaryDirectory() as tmp:
    exe = str(Path(tmp)/"lights")
    subprocess.run([os.environ.get("CXX","c++"), "-std=c++17", str(root/"tests/lights.cpp"), "-o", exe],check=True)
    actual = list(map(int,subprocess.check_output([exe,"indices"]).split()))
assert actual == expected
print("PASS: compiled LED indices match the stock table with ANSI adaptation")
if len(sys.argv)>2:
    with zipfile.ZipFile(sys.argv[2]) as archive:
        def read(name):
            path, = [s for s in archive.namelist() if s.endswith("_source/" + name)]
            return archive.read(path).decode()
        config, keymap = read("config.h"), read("keymap.c")
    assert '"yPo4l/GGbbbA"' in config
    assert "#define CHORDAL_HOLD" in config and "#define COMBO_COUNT 2" in config
    assert "KC_M, KC_COMMA, KC_DOT, MT(MOD_RALT, KC_SLASH)" in keymap
    assert "MT(MOD_LALT, KC_Z), KC_X, KC_C, KC_V" in keymap
    assert len(re.findall(r"COMBO\(combo[01], KC_SPACE\)", keymap)) == 2
    print("PASS: Voyager revision, Chordal Hold flag and Space combos")
if not (root/"stock/timing-trial.json").is_file():
    sys.exit(0)
before_hash = "e5d97c477fd5803316c91b93e1346ef6b0c5d2cd4a9607f16f274ddd8948a9e5"
trial = json.loads((root/"stock/timing-trial.json").read_text())
terms = [a.pop("tt") for a in trial["multiActions"] if "tt" in a]
assert len(terms)==8 and all(100<=t<=1000 for t in terms)
assert hashlib.sha256(json.dumps(trial,sort_keys=True).encode()).hexdigest() == before_hash
print("PASS: stock timing trial adds exactly eight tapping terms")

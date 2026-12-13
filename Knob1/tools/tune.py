"""Generate an offline timing trial from the saved on-device layout. No USB I/O."""
import json
from pathlib import Path
import sys

source = Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[2]/"Knob1-backup/serial-knob-000000/keymap.json"
layout = json.loads(source.read_text())
# Physical USB codes, not translated Dvorak letters. Keep the existing bindings.
terms = {"KC_A": 170, "KC_S": 165, "KC_D": 150, "KC_F": 150,
         "KC_J": 150, "KC_K": 150, "KC_L": 165, "KC_SCLN": 160}
changed = set()
for action in layout["multiActions"]:
    code = action["kcOnTap"]
    if code in terms and "Home Row Mod" in action["name"]:
        if code in changed:
            raise ValueError(f"duplicate mapping for {code}")
        changed.add(code)
        action["tt"] = terms[code]
if changed != set(terms):
    raise ValueError("Expected the eight existing Knob.1 home-row mods")
print(json.dumps(layout,separators=(",",":")))

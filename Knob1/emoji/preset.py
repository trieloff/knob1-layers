"""Generate a portable, text-only preset. Never export the user's BTT profile."""
import json
from pathlib import Path
from uuid import NAMESPACE_URL, uuid5

from shortcuts import KEYS, rule, rtf, combo


def uid(label):
    return str(uuid5(NAMESPACE_URL, "https://github.com/trieloff/knob1-layers#" + label)).upper()


def preset():
    rules = [rule(i) for i in range(len(KEYS))]
    dash = rule(0)
    dash.update(BTTTriggerNotes="Knob.1 Layers · two backticks → ⸺", BTTShortcutKeyCode=50,
                BTTShortcutModifierKeys=393216, BTTAdditionalConfiguration="401410",
                BTTShortcutAdvancedModifierKeys="401410")
    dash["BTTActionsToExecute"][0]["BTTAdditionalActionData"]["BTTActionTextToPaste"] = rtf("⸺")
    rules.append(dash)
    assert len(set(map(combo, rules))) == 13
    for i, trigger in enumerate(rules):
        trigger.update(BTTUUID=uid(f"trigger-{i}"), BTTOrder=i)
        action, = trigger["BTTActionsToExecute"]
        assert action["BTTPredefinedActionType"] == 118
        action.update(BTTUUID=uid(f"action-{i}"), BTTTriggerParentUUID=trigger["BTTUUID"])
    return dict(BTTPresetName="Knob.1 Layers", BTTPresetUUID=uid("preset"),
                BTTPresetCreatorNotes="Twelve emoji and the two-em dash. macOS Dvorak.",
                BTTPresetInfoURL="https://github.com/trieloff/knob1-layers",
                BTTPresetContent=[dict(BTTAppBundleIdentifier="BT.G", BTTAppName="Global",
                                       BTTTriggers=rules)], BTTPresetSnapAreas=[])


if __name__ == "__main__":
    Path(__file__).with_name("Knob1-Layers.bttpreset").write_text(
        json.dumps(preset(), indent=2, ensure_ascii=False) + "\n")

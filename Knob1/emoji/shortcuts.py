#!/usr/bin/env python3
"""Manage only Knob.1 Layers emoji shortcuts via BetterTouchTool's AppleScript API."""
import argparse
import json
import os
from pathlib import Path
import struct
import subprocess
import uuid

KEYS = json.loads(Path(__file__).with_name("keys.json").read_text())
STATE = Path.home() / "Library/Application Support/Knob1 Layers/emoji.json"
CLASS = "BTTTriggerTypeKeyboardShortcut"


def btt(command, value=None):
    if value is None:
        statement = f'get_triggers trigger_type "{CLASS}"'
        args = []
    else:
        statement = command + " (item 1 of argv)"
        args = [value]
    script = f'on run argv\n tell application "BetterTouchTool" to {statement}\nend run'
    return subprocess.check_output(["osascript", "-e", script, *args], text=True).strip()


def rtf(symbol):
    data = symbol.encode("utf-16le")
    units = struct.unpack("<" + "h" * (len(data) // 2), data)
    return r"{\rtf1\ansi\ansicpg1252\uc0 " + "".join(r"\u" + str(n) for n in units) + " }"


def rule(i):
    name, symbol, code = KEYS[i]
    # Function key flag plus Control and Shift (home) or Command (arrows).
    flags = 0x860000 if i < 8 else 0x940000
    left = str(flags | (3 if i < 8 else 9))
    return dict(BTTTriggerType=0, BTTTriggerClass=CLASS, BTTTriggerOnDown=1,
                BTTEnabled=1, BTTAutoAdaptToKeyboardLayout=0,
                BTTShortcutKeyCode=code, BTTShortcutModifierKeys=flags,
                BTTShortcutAdvancedModifierKeys=left, BTTAdditionalConfiguration=left,
                BTTTriggerNotes=f"Knob.1 Layers · {name} → {symbol}",
                BTTActionsToExecute=[dict(BTTIsPureAction=True,
                    BTTPredefinedActionType=118, BTTAdditionalActionData={
                        "BTTActionTextToPaste": rtf(symbol)})])


def combo(item):
    return item.get("BTTShortcutKeyCode"), item.get("BTTShortcutModifierKeys", 0) & 0x1e0000


def verify(i, ident):
    item = json.loads(btt("get_trigger", ident))
    expected = rule(i)
    name, symbol, _ = KEYS[i]
    fields = ("BTTShortcutKeyCode", "BTTShortcutModifierKeys",
              "BTTShortcutAdvancedModifierKeys", "BTTTriggerClass", "BTTTriggerOnDown")
    if item.get("BTTUUID") != ident or not item.get("BTTEnabled", 1) or any(
            item.get(k) != expected[k] for k in fields):
        raise SystemExit(f"Unexpected shortcut for {name}. Check BetterTouchTool before changing it.")
    actions = item.get("BTTActionsToExecute", [])
    if len(actions) != 1 or actions[0].get("BTTPredefinedActionType") != 118:
        raise SystemExit(f"Unexpected action for {name}.")
    data = actions[0]["BTTAdditionalActionData"]["BTTActionTextToPaste"]
    decoded = subprocess.check_output(["textutil", "-convert", "txt", "-stdin", "-stdout",
                                       "-format", "rtf"], input=data, text=True)
    if decoded != symbol:
        raise SystemExit(f"Text mismatch for {name}.")
    print(f"{name:5} {symbol}  verified")


def save(ids):
    STATE.parent.mkdir(parents=True, exist_ok=True)
    temp = STATE.with_suffix("." + uuid.uuid4().hex)
    with temp.open("x") as f:
        os.fchmod(f.fileno(), 0o600)
        json.dump(ids, f, indent=2)
    temp.replace(STATE)


def main(action):
    ids = json.loads(STATE.read_text()) if STATE.exists() else {}
    shortcuts = json.loads(btt("get_triggers"))
    if not isinstance(shortcuts, list):
        raise SystemExit("Cannot read BetterTouchTool shortcut list.")
    # Check all conflicts and previously installed actions before making changes.
    for i, (name, _, _) in enumerate(KEYS):
        ident = ids.get(name)
        matches = [s.get("BTTUUID") for s in shortcuts if combo(s) == combo(rule(i))]
        if action != "remove" and any(v != ident for v in matches):
            raise SystemExit(f"Existing shortcut conflicts with {name}. No changes made.")
        if ident:
            verify(i, ident)
        elif action == "check":
            raise SystemExit(f"Missing Knob.1 shortcut for {name}.")
    for i, (name, _, _) in enumerate(KEYS):
        if action == "install" and name not in ids:
            ident = btt("add_new_trigger", json.dumps(rule(i), ensure_ascii=False))
            uuid.UUID(ident)
            ids[name] = ident
            save(ids)
            verify(i, ident)
        elif action == "remove" and name in ids:
            btt("delete_trigger", ids[name])
            del ids[name]
            save(ids)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["install", "check", "remove"])
    main(parser.parse_args().action)

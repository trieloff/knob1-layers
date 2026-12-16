# Why Layers stopped at 84.25%

**Error 14 comes from Layers' single-reading cutoff.** With the saved current and voltage readings, the Work Louder 0.6.0 polling routine returned `fast_charge_cv_or_topoff` and stop reason `none` in an offline ESP32-S3 replay. This result assumes the two temperature protection bits were clear. Layers did not record those bits.

The replay identifies the software decision. The cause and duration of that current dip remain unknown. The subsequent hardware run kept the fault latch and charging limits in place.

## What the keyboard measured

The 14 December 2026 run requested a 90% ceiling. All 38 periodic readings during the main session after the trial reported step 4 and constant voltage. The cell stayed between 4.039 and 4.041 V. The gauge's average current declined from a mean of 137.2 mA over the first ten readings to 116.0 mA over the last ten. The host logged about once every ten seconds. These readings cannot resolve what happened between samples.

The following values come from the firmware's **saved decision** at 413.275 seconds, before the charger stopped. The later USB reading showed zero battery current and the restored voltage setting.

| MAX77972 register | Raw value | Meaning at the decision |
|---|---|---|
| Gauge percentage `07` | `5440` | 84.25% |
| Cell voltage `1A` and target `2A` | `C9FE`, `CA80` | 4.03984 V, about 10 mV below 4.05 V |
| Current `1C` and average `1D` | `0029`, `02B1` | 6.40625 mA and 107.65625 mA |
| Termination current `29` | `0280` | 100 mA |
| Temperature `1B` and die temperature `34` | `1BCE`, `1BCE` | Both 27.8 °C from the same internal sensor |
| Charger details `D6`, `D7`, `D8` | `DD60`, `3200`, `223B` | Input valid, enable high, constant voltage or top-off |
| Fuel gauge protection status `3E` | `0600` | Step 4, room zone, discharge flag clear |
| Protection status `3A` | Unrecorded | Includes TooHotC, Full and TooColdC |

The [MAX77972 top-off criteria](https://www.analog.com/media/en/technical-documentation/data-sheets/max77972.pdf#page=26) include a strict current test. Both current readings must be below the termination threshold. The saved average was **7.66 mA above** that threshold. The [charger phase](https://www.analog.com/media/en/technical-documentation/data-sheets/max77972.pdf#page=138) alone cannot establish that the battery finished charging.

## How the decisions differ

1. [Layers 0.2.22](KnobUSB/Charging.h) checks for confirmed taper first. The average prevented that outcome. After four seconds of startup allowance, one battery current reading under 10 mA triggers `LOW CURRENT 14`. The [Layers test](tests/charging.cpp) replays the stop. Changing only the raw average to `0280` (100 mA) still faults. At `027F` (99.84 mA) it stops with `TAPER STOP`. All three cases turn charging off and prevent an automatic restart.
2. [Work Louder 0.6.0](https://github.com/worklouder/knob-fw-releases/releases/tag/v0.6.0) checks the source, enable and [thermal protection flags](https://www.analog.com/media/en/technical-documentation/data-sheets/max77972.pdf#page=97). For the recorded phase, its controller returns reason zero without comparing current. A sweep of 144 current pairs around the 10 and 100 mA thresholds followed the identical instruction path. Other phases have their own checks, including average current.
3. Setting either missing thermal flag produced `thermal_fault`. Additional controls reproduced `no_input`, `chgen_low` and `timer_fault`. Setting the full bit alone left the stop reason at zero. This illustrates why a zero reason cannot tell us whether the hardware would keep passing current.

The previous Layers 0.2.21 stop at 84.0% also crossed 10 mA. That sample lacked average current and step information, so its taper status cannot be reconstructed.

## Voltage and temperature across versions

| Firmware | Room voltage target | Requested battery current | Temperature source |
|---|---:|---:|---|
| Work Louder v0.2.0, pre-update backup | 4.20 V | 1,500 mA | Startup requests an external thermistor |
| Work Louder 0.6.0, release preceding Layers | 4.20 V | 1,050 mA | Internal sensor in the board defaults |
| Layers 0.2.22, supervised run | 4.05 V | 1,050 mA | Internal sensor confirmed by register readback |

These are configured targets. The measured current varies. The older startup code cannot establish that an external sensor is fitted or working. On this unit `nADCCfg=0000` selects the [die temperature](https://www.analog.com/media/en/technical-documentation/data-sheets/max77972.pdf#page=154). Neither recorded temperature independently measures the cell.

The 0.6.0 setup routine first preserves the room field while merging the warm and cool settings. A later setter explicitly programs the [room voltage](https://www.analog.com/media/en/technical-documentation/data-sheets/max77972.pdf#page=156) from the board defaults. The replay verifies that supplying `5415` to that setter yields `5505`. Layers temporarily uses `5415` and restores `5505` after shutdown. The 90% selection changes the percentage ceiling alone. The lower voltage target can limit how far the gauge rises. Neither a specific maximum percentage nor a safe higher voltage can be inferred from this run.

**Follow-up in Layers 0.2.23** — The [recorder](KnobUSB/ChargeTrace.h) saves `ProtStatus` alongside `FProtStat` and retains 64 timestamped readings of voltage, both battery currents, input current and charger status. It freezes the history on the first stop. This shows the lead-up to a dip. It cannot show how long the dip would have lasted if charging had continued.

## First recorded taper stop on hardware

On 14 December 2026 the one supervised 0.2.23 run stopped at 86.12% with reason 21. The Mac downloaded 64 complete samples at 250 ms intervals. A second read from the keyboard matched every record. The final row also matched the separately saved decision. All rows showed phase `3200`, step 4 and `ProtStatus=0000`.

| Time since enabling | Battery current | Average current | Layers decision |
|---|---:|---:|---|
| 258.308 s | 104.063 mA | 104.219 mA | Continue |
| 258.558 s | 60.156 mA | 102.969 mA | Continue |
| 258.808 s | 54.531 mA | 99.688 mA | Taper stop |

Only the final row met both current thresholds. The battery current never fell below 43.75 mA in this window. The [regression test](tests/charging.cpp) replays these three polls. With the measured protection flags, Work Louder 0.6.0 returned `fast_charge_cv_or_topoff` and `stop=none` for all 64 rows. This run verified the Layers taper decision without reproducing the earlier low-current fault. The replay cannot predict the final percentage or time to termination under stock firmware.

## Reproducing the comparison offline

Use the [0.6.0 merged release](https://github.com/worklouder/knob-fw-releases/releases/download/v0.6.0/firmware_0.6.0_merged.bin) and the [pinned esp32sim archive](https://codeload.github.com/mikroverk/esp32sim/tar.gz/09d6678441d15be65fe33c1a1f292c8996dc0d6a). From the repository root with Rust, Cargo, a C++17 compiler, tar and shasum installed, run the following commands with your local paths.

```sh
Knob1/test.sh
Knob1/tests/stock-charge.sh /path/to/firmware_0.6.0_merged.bin /path/to/esp32sim.tar.gz
```

To replay an enabled [0.2.23 trace](README.md#charging-messages-and-saved-history), append the JSON file as a third argument. This option also uses Python 3. It reads `D6`, `D7`, `3A`, `1C` and `1D` from each saved row. For each constant-current or constant-voltage row, the replay infers the enable pin from `D6`, evaluates the stock polling branch independently and prints the result. It explicitly skips other phases.

The [launcher](tests/stock-charge.sh) checks both SHA-256 digests and builds in a temporary directory. The [replay](tests/stock-charge.rs) uses the same Xtensa LX7 core revision as the 3D demo. It executes selected instructions in flat memory. It supplies the shared register values, models an enabled pin and assumes no previous stop timestamp or event listener. Unspecified fields start at zero. The test stops before the previous-reason comparison. It does not boot the whole firmware, simulate the battery, access USB or run the charger.

### Addresses for independent review

The 0.6.0 release SHA-256 is `30507e507ed151e21e736a9a582dbfa2f23d940c2bc489b67f40d7b7cd29d66d`. The merged image maps file offset `0xF0020` to `0x42000020` and `0x10020` to `0x3C1C0020`.

| 0.6.0 virtual address | Evidence |
|---|---|
| `0x42005728`, `0x4206557E`, `0x42062B78` | Board defaults, sensor arguments and temperature mask |
| `0x4219F2F9`, `0x42064EC6`, `0x420629F0`, `0x42062A54` | Profile merge, setter calls, room voltage and current |
| `0x42062E48`, `0x42062E18`, `0x42062E30` | Register table and signed current conversions |
| `0x42062376` to `0x42062452` | Poll after the register copy, including the controller call at `0x420623E3` |
| `0x420614B0`, `0x4219F534` | Thermal mask `0x5000` and phase decoder. Phase 2 maps to state 3, then reason 0 |
| `0x42063536` to `0x420636C4` | Diagnostic labels selected using the two resulting codes |

The separate v0.2.0 check used static disassembly of the application in the local pre-update backup. The embedded application hash verified. The startup call at `0x420850F8` reaches `0x4200DF0C`. The configuration calls at `0x4200DF7C` through `0x4200DFB2` pass the sensor selection, voltage and current to `0x42081384`, `0x4208143C` and `0x420813C4`. No personal flash dump is required for the 0.6.0 replay.

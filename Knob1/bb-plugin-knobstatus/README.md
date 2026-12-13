# Knob status for bb

This local companion pushes three fields to a Knob.1 running the Layers firmware over its USB CDC interface. It uses the thread selection heuristic and context usage event from the bbknob project. It never uses the CrowPanel port or reads prompts. It requires the esptool Python environment with pyserial on this Mac.

Install from this directory with `bb plugin install .`. Set `bb plugin config knobstatus set serial SERIAL` to the 12 uppercase hex digits of the board's custom USB serial. Only the matching custom board receives data. The helper sends a status query to verify the firmware version, sends a bounded single-line update, confirms the reported context fill and closes the port. It retries on the next change or heartbeat if the port is busy.

- Run `bb knobstatus` for the latest acknowledgement or `bb knobstatus push` to force a refresh.
- The most recently read open bb thread is used as a proxy for focus. To lock the display to a particular thread, run `bb plugin config knobstatus set thread THREAD_ID`. Undo with `bb plugin config knobstatus unset thread`.
- Model comes from the thread's resolved execution options. Context fill is rounded used tokens divided by the model window. It displays as unknown if usage is unavailable.
- The wire format is `@BB1|model|percent|state` followed by a newline. A value of -1 means unknown. A 10-second heartbeat keeps it live. The keyboard clears the feed on unplug or after 20 seconds without updates.
- Run `bb plugin disable knobstatus` to stop the service and `bb plugin enable knobstatus` to restart. The other bbknob plugin is independent.

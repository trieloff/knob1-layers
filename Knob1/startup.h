#pragma once
#include "sdkconfig.h"
// Select the ESP-IDF component startup supported by the Arduino core.
#undef CONFIG_AUTOSTART_ARDUINO
#define CONFIG_AUTOSTART_ARDUINO 0
#define KNOB_EXPERIMENT 1

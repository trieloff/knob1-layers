#pragma once
#include "LightMap.h"
#include "WiredPower.h"

// Two IS31FL3733 drivers on the Knob.1's shared I2C bus.
class LayerLights {
    using Layer=knob::Layer;
    i2c_master_dev_handle_t chips[2]{};
    Layer current=Layer::base;
    static bool writePair(i2c_master_dev_handle_t chip,uint8_t reg,uint8_t value) {
        uint8_t bytes[]={reg,value};
        return i2c_master_transmit(chip,bytes,sizeof(bytes),15)==ESP_OK;
    }
    static bool page(i2c_master_dev_handle_t chip,uint8_t number) {
        return writePair(chip,0xfe,0xc5) && writePair(chip,0xfd,number);
    }
    static bool writeMask(i2c_master_dev_handle_t chip,const uint8_t* bits) {
        uint8_t packet[25]={0};
        if (bits) memcpy(packet+1,bits,24);
        return i2c_master_transmit(chip,packet,sizeof(packet),15)==ESP_OK;
    }
    static bool configure(i2c_master_dev_handle_t chip) {
        // Reading the function-page reset register clears the old driver state.
        uint8_t reset=0x11,ignored;
        if (!page(chip,3) ||
            i2c_master_transmit_receive(chip,&reset,1,&ignored,1,15)!=ESP_OK) return false;
        vTaskDelay(pdMS_TO_TICKS(2));
        // Keep outputs blank while setting the global current below stock (0x80).
        if (!page(chip,3) || !writePair(chip,0,0) || !writePair(chip,1,0x50) ||
            !writePair(chip,0x0f,7) || !writePair(chip,0x10,7) ||
            !page(chip,0) || !writeMask(chip,nullptr) || !page(chip,1)) return false;
        constexpr uint8_t duty[]={128,72,80};
        for (int row=0;row<12;row++) {
            uint8_t pwm[17]={uint8_t(16*row)};
            memset(pwm+1,duty[row%3],16);
            if (i2c_master_transmit(chip,pwm,sizeof(pwm),15)!=ESP_OK) return false;
        }
        // Leave page zero selected. Layer changes need only two 24-byte masks.
        return page(chip,3) && writePair(chip,0,1) && page(chip,0);
    }
public:
    bool start(WiredPower& power) {
        if (!power.lightPower(true)) return false;
        vTaskDelay(pdMS_TO_TICKS(10));
        for (int i=0;i<2;i++) {
            i2c_device_config_t dev{};
            dev.dev_addr_length=I2C_ADDR_BIT_LEN_7;
            dev.device_address=i==0 ? 0x50 : 0x53;
            dev.scl_speed_hz=400000;
            if (i2c_master_probe(power.i2c(),dev.device_address,15)!=ESP_OK) return false;
            if (!chips[i] &&
                i2c_master_bus_add_device(power.i2c(),&dev,&chips[i])!=ESP_OK) return false;
        }
        for (auto chip:chips) if (!configure(chip)) return false;
        current=Layer::base;
        return true;
    }
    bool show(Layer layer) {
        if (current==layer) return true;
        static constexpr auto off=knob::lightMask(Layer::base);
        static constexpr auto numbers=knob::lightMask(Layer::numbers);
        static constexpr auto mouse=knob::lightMask(Layer::mouse);
        static constexpr auto emoji=knob::lightMask(Layer::emoji);
        static constexpr auto pairing=knob::lightMask(Layer::pairing);
        static constexpr auto passkey=knob::lightMask(Layer::passkey);
        static constexpr auto retry=knob::lightMask(Layer::retry);
        const auto& mask=layer==Layer::emoji ? emoji : layer==Layer::numbers ? numbers : layer==Layer::mouse ? mouse :
                         layer==Layer::pairing ? pairing : layer==Layer::passkey ? passkey :
                         layer==Layer::retry ? retry : off;
        for (int i=0;i<2;i++) if (!writeMask(chips[i],mask.bits[i])) return false;
        current=layer;
        return true;
    }
};

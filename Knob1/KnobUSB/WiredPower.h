#pragma once
#include <driver/i2c_master.h>

#include "Charging.h"

// GPB2 gates the charger and can survive a warm reset. Drive it low before startup.
// The sole owner after startup is the peripheral task.
class WiredPower {
    i2c_master_bus_handle_t bus = nullptr;
    i2c_master_dev_handle_t chip = nullptr;
    i2c_master_dev_handle_t gauge = nullptr;
    i2c_master_dev_handle_t config=nullptr;
    static constexpr uint8_t DIR = 0x01, GPIO = 0x13, LATCH = 0x15;
    static constexpr uint8_t enable = 1u<<2, cableAbsent = 1u<<1, lights = 1u<<7;
    bool high=false,relock=false;
    bool sendWord(uint16_t reg,uint16_t value) {
        uint8_t bytes[]={uint8_t(reg),uint8_t(value),uint8_t(value>>8)};
        // The only write on the second I2C address is the working voltage profile.
        if (reg>=256) return reg==0x1cc && config && !high &&
            i2c_master_transmit(config,bytes,3,15)==ESP_OK;
        return gauge && i2c_master_transmit(gauge,bytes,3,15)==ESP_OK;
    }
    // MAX77972 USR.NLOCK guards the working configuration. The documented
    // double write changes the RAM lock. No copy-to-NVM command is exposed.
    bool setLock(uint16_t value) {
        uint16_t lock;
        return sendWord(0xe1,value) && sendWord(0xe1,value) &&
               word(0xe1,lock) && charging::lockBit(lock)==value;
    }
    bool writeConfig(uint16_t reg,uint16_t value) {
        uint16_t lock;
        if (!word(0xe1,lock) || lock==0xffff) return false;
        bool ok=true;
        if (charging::lockBit(lock)) { relock=true; ok=setLock(0); }
        if (ok) ok=sendWord(reg,value);
        if (!restoreLock()) return false;
        if (!ok) return false;
        for (int i=0;i<5;i++) {
            vTaskDelay(pdMS_TO_TICKS(5));
            uint16_t actual;
            if (!word(reg,actual)) return false;
            if (reg==0xd2 ? (actual&0xfffe)==charging::stock2 : actual==value)
                return true;
        }
        return false;
    }
    bool readReg(uint8_t reg,uint8_t& value) {
        return i2c_master_transmit_receive(chip,&reg,1,&value,1,25)==ESP_OK;
    }
    bool writeReg(uint8_t reg,uint8_t value) {
        uint8_t command[] = {reg,value};
        return i2c_master_transmit(chip,command,sizeof(command),25)==ESP_OK;
    }
public:
    bool restoreLock() {
        if (relock && setLock(1)) relock=false;
        return !relock;
    }
    bool inputs() {
        uint8_t a,b,dir;
        if (!readReg(0,dir) || (dir&0x3c)!=0x3c || !readReg(0x0c,a) || !readReg(0x0d,b)) return false;
        return writeReg(0x0c,a|0x3c) && writeReg(0x0d,b|0x42);
    }
    bool readDials(uint8_t& pins) { return readReg(0x12,pins); }
    bool cable(bool& plugged,bool& switched) {
        uint8_t port;
        if (!readReg(GPIO,port) || bool(port&enable)!=high) return false;
        plugged=!(port&cableAbsent);
        // With VBUS the stock driver removes the GPB6 pull-up to sample the switch.
        uint8_t pull;
        if (!readReg(0x0d,pull)) return false;
        uint8_t desired=plugged ? (pull&~0x40) : (pull|0x40);
        if (desired!=pull && !writeReg(0x0d,desired)) return false;
        switched=(port&0x40)!=0;
        return true;
    }
    // Allow only the watchdog and a lower volatile regulation voltage.
    bool setting(uint16_t reg,uint16_t value) {
        using namespace charging;
        uint16_t stock,session,prior;
        switch (reg) {
            case 0xd0: stock=stock0; session=guarded0; break;
            case 0x1cc: {
                uint16_t flags;
                if (!gateMatches(false) || !offConfirmed(flags)) return false;
                stock=stockProfile; session=sessionProfile; break;
            }
            default: return false;
        }
        if (high || (value!=stock && value!=session) || !word(reg,prior) ||
            (prior!=stock && prior!=session)) return false;
        return prior==value ? restoreLock() : writeConfig(reg,value);
    }
    bool pet() {
        uint16_t flags,wd;
        return word(0xd0,flags) && flags==charging::guarded0 && word(0xd2,wd) &&
            (wd&0xfffe)==charging::stock2 && writeConfig(0xd2,charging::stock2|1);
    }
    bool gateMatches(bool expected) {
        uint8_t dir,latch,port;
        return readReg(DIR,dir) && (dir&0x7f)==0x7b &&
            readReg(LATCH,latch) && bool(latch&enable)==expected &&
            readReg(GPIO,port) && bool(port&enable)==expected;
    }
    bool offConfirmed(uint16_t &flags) {
        for (int attempt=0;attempt<5;attempt++) {
            if (!word(0xd6,flags)) return false;
            if (!(flags&0x4000) || (flags&1)) return true;
            vTaskDelay(pdMS_TO_TICKS(50));
        }
        return false;
    }
    bool gate(bool on) {
        uint8_t latch;
        bool usb=false,sw=false;
        uint16_t offer=0,mode=0;
        if (on && (!gateMatches(false) || !cable(usb,sw) || !usb ||
            !word(0xd4,mode) || mode!=charging::stock4 ||
            !word(0xd8,offer) || !charging::typeC(offer))) return false;
        if (!readReg(LATCH,latch) || !writeReg(LATCH,on?(latch|enable):(latch&~enable))) return false;
        if (!gateMatches(on)) return false;
        high=on;
        return true;
    }
    // MAX77972 fuel gauge, low byte first.
    bool battery(int& millivolts,int& percent) {
        if (!gauge) {
            i2c_device_config_t dev{};
            dev.dev_addr_length=I2C_ADDR_BIT_LEN_7;
            dev.device_address=0x36;
            dev.scl_speed_hz=100000;
            if (i2c_master_bus_add_device(bus,&dev,&gauge)!=ESP_OK) return false;
        }
        uint8_t v=0x1a,s=0x07,cell[2],soc[2];
        if (i2c_master_transmit_receive(gauge,&v,1,cell,2,15)!=ESP_OK ||
            i2c_master_transmit_receive(gauge,&s,1,soc,2,15)!=ESP_OK) return false;
        millivolts=((cell[1]<<8)|cell[0])*5/64;
        percent=soc[1];
        return millivolts>=2500 && millivolts<=4600 && percent<=100;
    }
    bool word(unsigned address,uint16_t &out) {
        if (address>0x1ff || !gauge) return false;
        if (address>=256 && !config) {
            i2c_device_config_t dev{};
            dev.dev_addr_length=I2C_ADDR_BIT_LEN_7;
            dev.device_address=0x37;
            dev.scl_speed_hz=100000;
            if (i2c_master_bus_add_device(bus,&dev,&config)!=ESP_OK) return false;
        }
        uint8_t reg=uint8_t(address),data[2];
        if (i2c_master_transmit_receive(address<256 ? gauge : config,&reg,1,data,2,15)!=ESP_OK)
            return false;
        out=(data[1]<<8)|data[0];
        return true;
    }
    // Fixed read-only list. Never expose an arbitrary I2C command over USB.
    void diagnostic(char *buf,size_t len) {
        static constexpr unsigned regs[]={
            0x21,0x00,0x07,0x0c,0x18,0x19,0x1a,0x1b,0x1c,0x1d,0x1f,
            0x28,0x29,0x2a,0x34,0x3a,0x3e,0x51,0x52,0xa3,0xb0,0xd0,0xd1,0xd2,
            0xd3,0xd4,0xd5,0xd6,0xd7,0xd8,0xe1,0x1c2,0x1c8,0x1c9,0x1ca,
            0x1cc,0x1cd,0x1ce,0x1cf,0x1d1,0x1d5};
        uint8_t port;
        size_t used=snprintf(buf,len,"Power port=%02x",readReg(GPIO,port)?port:0xff);
        for (auto r:regs) {
            if (used+10>=len) break;
            uint16_t val;
            used+=word(r,val) ? snprintf(buf+used,len-used," %03x=%04x",r,val) :
                               snprintf(buf+used,len-used," %03x=FAIL",r);
        }
    }
    bool begin() {
        i2c_master_bus_config_t pins{};
        pins.i2c_port=I2C_NUM_0;
        pins.sda_io_num=GPIO_NUM_8;
        pins.scl_io_num=GPIO_NUM_9;
        pins.clk_source=I2C_CLK_SRC_DEFAULT;
        pins.glitch_ignore_cnt=7;
        pins.flags.enable_internal_pullup=true;
        if (i2c_new_master_bus(&pins,&bus)!=ESP_OK) return false;
        i2c_device_config_t dev{};
        dev.dev_addr_length=I2C_ADDR_BIT_LEN_7;
        dev.device_address=0x20;
        dev.scl_speed_hz=100000;
        if (i2c_master_bus_add_device(bus,&dev,&chip)!=ESP_OK) return false;
        uint8_t a,b,dir,latch,pol;
        // Only accept the MCP23017 bank 0 layout and expected port direction.
        if (!readReg(0x0a,a) || !readReg(0x0b,b) || a!=b || (a&0x80) ||
            !readReg(DIR,dir) || (dir & 0x7b)!=0x7b ||
            !readReg(0x03,pol) || (pol&(enable|cableAbsent)) ||
            !readReg(LATCH,latch)) return false;
        if ((latch&enable) && !writeReg(LATCH,latch & ~enable)) return false;
        if ((dir&enable) && !writeReg(DIR,dir & ~enable)) return false;
        return readReg(DIR,dir) && !(dir&enable) &&
               readReg(LATCH,latch) && !(latch&enable) && gateMatches(false);
    }
    bool wired() {
        uint8_t port;
        return readReg(GPIO,port) && !(port&cableAbsent) && bool(port&enable)==high;
    }
    i2c_master_bus_handle_t i2c() const { return bus; }
    // GPB7 controls the LED drivers. Preserve every other output, and never
    // enable the lights if the USB or charge-enable checks fail.
    bool lightPower(bool on) {
        uint8_t dir,latch;
        if (on && !wired()) return false;
        if (!readReg(DIR,dir) || !readReg(LATCH,latch) ||
            (dir & 0x7f)!=0x7b || bool(latch & enable)!=high) return false;
        uint8_t next=on ? (latch|lights) : (latch & ~lights);
        if (next!=latch && !writeReg(LATCH,next)) return false;
        if ((dir&lights) && !writeReg(DIR,dir & ~lights)) return false;
        return readReg(DIR,dir) && !(dir&(enable|lights)) &&
               readReg(LATCH,latch) && latch==next;
    }
};

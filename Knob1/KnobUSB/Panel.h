#pragma once
#include "Dashboard.h"
#include <driver/spi_master.h>
#include <driver/ledc.h>
#include <initializer_list>
#include <esp_heap_caps.h>
class Panel {
    static constexpr gpio_num_t dc=GPIO_NUM_38,rst=GPIO_NUM_39;
    static constexpr ledc_mode_t speed=LEDC_LOW_SPEED_MODE;
    static constexpr ledc_channel_t channel=LEDC_CHANNEL_2;
    spi_device_handle_t spi=nullptr;
    screen::Row *stripe=nullptr;
    bool send(bool data,const void* bytes,size_t n) {
        gpio_set_level(dc,data);
        spi_transaction_t t{};
        t.length=8*n; t.tx_buffer=bytes;
        return spi_device_transmit(spi,&t)==ESP_OK;
    }
    bool cmd(uint8_t command,std::initializer_list<uint8_t> args={}) {
        return send(false,&command,1) && (!args.size() || send(true,args.begin(),args.size()));
    }
    void pause(int ms) { vTaskDelay(pdMS_TO_TICKS(ms)); }
public:
    void brightness(int duty) {
        ledc_set_duty(speed,channel,duty);
        ledc_update_duty(speed,channel);
    }
    bool begin() {
        ledc_timer_config_t timer{};
        timer.speed_mode=speed; timer.duty_resolution=LEDC_TIMER_8_BIT;
        timer.timer_num=LEDC_TIMER_1; timer.freq_hz=10000; timer.clk_cfg=LEDC_AUTO_CLK;
        if (ledc_timer_config(&timer)!=ESP_OK) return false;
        ledc_channel_config_t light{};
        light.gpio_num=2; light.speed_mode=speed; light.channel=channel; light.timer_sel=timer.timer_num;
        if (ledc_channel_config(&light)!=ESP_OK) return false;
        gpio_config_t gpio{};
        gpio.pin_bit_mask=(1ULL<<dc)|(1ULL<<rst); gpio.mode=GPIO_MODE_OUTPUT;
        if (gpio_config(&gpio)!=ESP_OK) return false;
        spi_bus_config_t bus{};
        bus.sclk_io_num=36; bus.mosi_io_num=35; bus.miso_io_num=-1;
        bus.quadwp_io_num=bus.quadhd_io_num=-1; bus.max_transfer_sz=4000;
        if (spi_bus_initialize(SPI3_HOST,&bus,SPI_DMA_CH_AUTO)!=ESP_OK) return false;
        spi_device_interface_config_t dev{};
        dev.mode=3; dev.clock_speed_hz=40000000; dev.spics_io_num=40; dev.queue_size=1;
        if (spi_bus_add_device(SPI3_HOST,&dev,&spi)!=ESP_OK) return false;
        stripe=(screen::Row*)heap_caps_malloc(20*sizeof(screen::Row),MALLOC_CAP_DMA);
        if (!stripe) return false;
        gpio_set_level(rst,0); pause(20); gpio_set_level(rst,1); pause(150);
        if (!cmd(0x11)) return false;
        pause(120);
        if (!cmd(0x13) || !cmd(0x36,{0}) || !cmd(0xb6,{10,0x82}) ||
            !cmd(0xb0,{0,0xc0}) || !cmd(0x3a,{5})) return false;
        pause(10);
        if (!cmd(0xb2,{12,12,0,0x33,0x33}) || !cmd(0xb7,{0x35}) || !cmd(0xbb,{0x1a}) ||
            !cmd(0xc0,{0x2c}) || !cmd(0xc2,{1}) || !cmd(0xc3,{11}) ||
            !cmd(0xc4,{0x20}) || !cmd(0xc6,{0x1f}) || !cmd(0xd0,{0xa4,0xa1}) ||
            !cmd(0x21) || !cmd(0x36,{0xc0}) || !cmd(0x29)) return false;
        pause(120);
        return true;
    }
    bool render(const Dashboard& d) {
        // Render directly into the DMA buffer. No full-size framebuffer is needed.
        for (int y=0;y<310;y+=20) {
            int rows=y==300?10:20;
            int first=y+5,last=first+rows-1;
            screen::Canvas(stripe,y,rows).draw(d);
            for (int row=0;row<rows;row++) for (int i=0;i<100;i++)
                stripe[row][i]=__builtin_bswap16(stripe[row][i]);
            if (!cmd(0x2a,{0,70,0,169}) || !cmd(0x2b,{uint8_t(first>>8),uint8_t(first),uint8_t(last>>8),uint8_t(last)}) ||
                !cmd(0x2c) || !send(true,stripe,rows*200)) return false;
        }
        brightness(d.sleep ? 0 : d.dim ? 17 : d.wired ? 144 : 70);
        return true;
    }
};

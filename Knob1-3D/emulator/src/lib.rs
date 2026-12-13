use esp_periph::i2c::I2cDevice;
use esp_soc::{board::BoardEdge, usb_host::UsbHost, BoardModel, SocBus};
use std::{cell::RefCell, rc::Rc};
type Shared = Rc<RefCell<Panel>>;
pub struct Panel {
    pub pressed: [u16; 6],
    pub scans: u32,
    pub spi: u32,
    pub i2c: u32,
    pub screen: Vec<u8>,
    pub lcd: u32,
    pub dials: u8,
    pub mask: [u8; 48],
}
struct Board {
    data: Shared,
    out: u64,
    levels: u16,
    edges: Vec<BoardEdge>,
    cmd: u8,
    offset: usize,
}
const ROWS: [u8; 6] = [4, 5, 6, 45, 1, 42];
const COLS: [u8; 14] = [48, 47, 21, 14, 13, 12, 11, 10, 46, 3, 18, 17, 43, 41];
impl BoardModel for Board {
    fn name(&self) -> &'static str {
        "Knob.1"
    }
    fn gpio_output_at(&mut self, cycle: u64, _changes: &[(u8, bool)], _enabled: u64, output: u64) {
        if output & (1 << 4) != 0 && self.out & (1 << 4) == 0 {
            self.data.borrow_mut().scans += 1;
        }
        self.out = output;
        let mut next = 0u16;
        for (r, p) in ROWS.iter().enumerate() {
            if output & (1u64 << p) != 0 {
                next |= self.data.borrow().pressed[r];
            }
        }
        let mut diff = next ^ self.levels;
        self.levels = next;
        while diff != 0 {
            let c = diff.trailing_zeros() as usize;
            self.edges.push(BoardEdge {
                cycle,
                pin: COLS[c],
                level: next & (1 << c) != 0,
            });
            diff &= diff - 1;
        }
    }
    fn input_levels(&self) -> Vec<(u8, bool)> {
        COLS.iter().map(|&pin| (pin, false)).collect()
    }
    fn take_edges(&mut self) -> Vec<BoardEdge> {
        std::mem::take(&mut self.edges)
    }
    fn i2c_devices(&mut self) -> Vec<(u8, u8, Box<dyn I2cDevice>)> {
        [0x20, 0x36, 0x50, 0x53]
            .into_iter()
            .map(|addr| {
                let mut regs = [0u8; 256];
                if addr == 0x20 {
                    regs[0] = 255;
                    regs[1] = 255;
                }
                let dev = Peripheral {
                    addr,
                    regs,
                    data: self.data.clone(),
                    reg: 0,
                    n: 0,
                    first: false,
                    page: 0,
                };
                (0, addr, Box::new(dev) as Box<dyn I2cDevice>)
            })
            .collect()
    }
    fn spi_tx(&mut self, _host: u8, tx: &[u8]) {
        let mut panel = self.data.borrow_mut();
        panel.spi += 1;
        if tx.is_empty() {
            return;
        }
        if self.out & (1 << 38) == 0 {
            self.cmd = tx[0];
            return;
        }
        match self.cmd {
            0x2b if tx.len() >= 4 => {
                self.offset =
                    usize::from(u16::from_be_bytes([tx[0], tx[1]])).saturating_sub(5) * 200;
            }
            0x2c if self.offset + tx.len() <= 62000 => {
                panel.screen[self.offset..self.offset + tx.len()].copy_from_slice(tx);
                self.offset += tx.len();
                if self.offset == 62000 {
                    panel.lcd += 1;
                }
            }
            _ => (),
        }
    }
}
struct Peripheral {
    addr: u8,
    regs: [u8; 256],
    data: Shared,
    reg: u8,
    n: usize,
    first: bool,
    page: u8,
}
impl I2cDevice for Peripheral {
    fn start(&mut self, read: bool) -> bool {
        self.first = !read;
        self.n = 0;
        self.data.borrow_mut().i2c += 1;
        true
    }
    fn write(&mut self, b: u8) -> bool {
        if self.first {
            self.first = false;
            self.reg = b;
            return true;
        }
        let i = self.reg.wrapping_add(self.n as u8) as usize;
        self.regs[i] = b;
        if self.addr == 0x50 || self.addr == 0x53 {
            if i == 0xfd {
                self.page = b;
            }
            if self.page == 0 && i < 24 {
                self.data.borrow_mut().mask[if self.addr == 0x50 { i } else { 24 + i }] = b;
            }
        }
        self.n += 1;
        true
    }
    fn read(&mut self) -> u8 {
        let value = match (self.addr, self.reg) {
            (0x20, 0x12) => self.data.borrow().dials,
            (0x20, 0x13) => 0x40 | (self.regs[0x15] & 0x80),
            (0x36, 0x1a) => 49920u16.to_le_bytes()[self.n % 2],
            (0x36, 7) => (68u16 << 8).to_le_bytes()[self.n % 2],
            _ => self.regs[self.reg.wrapping_add(self.n as u8) as usize],
        };
        self.n += 1;
        value
    }
}
pub struct Rig {
    pub m: esp32s3::Machine,
    pub data: Shared,
}
impl Rig {
    pub fn new(rom: &[u8], loader: &[u8], partition: &[u8], app: &[u8]) -> Self {
        let mac = [2, 0, 0, 0, 0, 1];
        let mut m = esp32s3::Machine::new(mac, esp32s3::bus::SocBus::new(16 << 20, 0, mac));
        m.bus.set_flash_size(16 << 20);
        m.console.mask = 0;
        let data = Rc::new(RefCell::new(Panel {
            pressed: [0; 6],
            scans: 0,
            spi: 0,
            i2c: 0,
            screen: vec![0; 62000],
            lcd: 0,
            dials: 255,
            mask: [0; 48],
        }));
        m.bus.board = Box::new(Board {
            data: data.clone(),
            out: 0,
            levels: 0,
            cmd: 0,
            offset: 0,
            edges: vec![],
        });
        m.bus.attach_board_devices();
        m.load_rom(rom).unwrap();
        m.write_flash(0, loader).unwrap();
        m.write_flash(0x8000, partition).unwrap();
        m.write_flash(0x10000, app).unwrap();
        m.bus.attach_usb_host(Default::default()).unwrap();
        m.boot_rom();
        UsbHost::new(&mut m).power_on().unwrap();
        Rig { m, data }
    }
}

// Embed the complete flash inputs, including the byte-identical release application.
// Each worker owns a fresh virtual board. No bridge to the browser's real USB devices.
#[cfg(target_arch = "wasm32")]
mod web {
    use super::*;
    use esp_soc::usb_host::UsbError;
    thread_local! {
        static BOARD: RefCell<Rig> = RefCell::new(Rig::new(
            include_bytes!("../../../roms/esp32s3_rev0_rom.elf"),
            include_bytes!("../../../compile/KnobUSB.ino.bootloader.bin"),
            include_bytes!("../../../compile/KnobUSB.ino.partitions.bin"),
            include_bytes!("../../../KnobUSB-experimental.app.bin")
        ));
    }
    #[link(wasm_import_module = "env")]
    extern "C" {
        fn report(ptr: *const u8, len: usize);
    }
    #[no_mangle]
    pub extern "C" fn idle(ms: u32) {
        BOARD.with(|r| {
            UsbHost::new(&mut r.borrow_mut().m)
                .idle_ns(ms as u64 * 1_000_000)
                .unwrap()
        })
    }
    #[no_mangle]
    pub extern "C" fn connect() {
        BOARD.with(|r| {
            let mut r = r.borrow_mut();
            let mut host = UsbHost::new(&mut r.m);
            host.timing.control_timeout_ns = 400_000_000;
            host.enumerate(2_000_000_000).unwrap();
            let desc = host.device.unwrap();
            assert_eq!((desc.vendor, desc.product), (0x303a, 2));
        })
    }
    #[no_mangle]
    pub extern "C" fn sample(percent: u32) {
        BOARD.with(|r| {
            let mut r = r.borrow_mut();
            let mut host = UsbHost::new(&mut r.m);
            // Set DTR/RTS on the virtual CDC interface, then send a sample status.
            host.control([0x21, 0x22, 3, 0, 1, 0, 0, 0], vec![])
                .unwrap();
            let line = format!("@BB1|gpt-6|{}|ACTIVE\n", percent.min(100));
            host.bulk_out(3, 64, line.into_bytes(), 100_000_000)
                .unwrap();
        })
    }
    #[no_mangle]
    pub extern "C" fn run(ms: u32) {
        BOARD.with(|r| {
            let mut r = r.borrow_mut();
            let mut host = UsbHost::new(&mut r.m);
            let until = host.now_ns() + ms as u64 * 1_000_000;
            // Endpoint 0x81 on the composite keyboard, mouse and media device.
            while host.now_ns() < until {
                let left = until - host.now_ns();
                match host.bulk_in(1, 64, 64, left.min(2_000_000)) {
                    Ok(buf) => unsafe { report(buf.as_ptr(), buf.len()) },
                    Err(UsbError::Timeout) => (),
                    Err(e) => panic!("{e:?}"),
                }
            }
        })
    }
    #[no_mangle]
    pub extern "C" fn key(pos: usize, down: bool) {
        assert!(pos < 84);
        BOARD.with(|r| {
            let rig = r.borrow();
            let mut board = rig.data.borrow_mut();
            let row = &mut board.pressed[pos / 14];
            let bit = 1 << (pos % 14);
            if down {
                *row |= bit
            } else {
                *row &= !bit
            }
        })
    }
    #[no_mangle]
    pub extern "C" fn dials(value: u8) {
        BOARD.with(|r| r.borrow().data.borrow_mut().dials = value);
    }
    #[no_mangle]
    pub extern "C" fn insns() -> f64 {
        BOARD.with(|r| r.borrow().m.insns() as f64)
    }
    #[no_mangle]
    pub extern "C" fn frame() -> u32 {
        BOARD.with(|r| r.borrow().data.borrow().lcd)
    }
    #[no_mangle]
    pub extern "C" fn pixels() -> *const u8 {
        BOARD.with(|r| r.borrow().data.borrow().screen.as_ptr())
    }
    #[no_mangle]
    pub extern "C" fn lights() -> *const u8 {
        BOARD.with(|r| r.borrow().data.borrow().mask.as_ptr())
    }
}

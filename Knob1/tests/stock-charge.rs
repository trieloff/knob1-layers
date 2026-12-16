// Run selected Work Louder 0.6.0 instructions in flat memory. No peripherals.
// Address map, assumptions and reproduction steps are in ../stock-charging.md.
use std::collections::BTreeMap;
use xtensa_lx7::{state::ps, step, Bus, Cpu, FlatRam};

const BASE: u32 = 0x4200_0000;
// Scratch in unused emulator memory beyond the code segment.
const DRIVER: u32 = BASE + 0x1d0000;
const SNAP: u32 = DRIVER + 176;
const SP: u32 = BASE + 0x1f0000;

fn cpu(pc: u32) -> Cpu {
    let mut cpu = Cpu::new(0);
    cpu.pc = pc;
    cpu.ps = ps::WOE;
    cpu.cpenable = 1;
    cpu.windowbase = 0;
    cpu.windowstart = 1;
    cpu.set_ar(1, SP);
    cpu
}

fn call8(pc: u32, arg0: u32, arg1: u32) -> Cpu {
    let mut cpu = cpu(pc);
    cpu.ps |= 2 << ps::CALLINC_SHIFT;
    cpu.set_ar(8, 0x8000_0000 | (BASE & 0x3fff_ffff)); // RETW to BASE
    cpu.set_ar(10, arg0);
    cpu.set_ar(11, arg1);
    cpu
}

fn run(cpu: &mut Cpu, ram: &mut FlatRam, end: u32) -> Vec<u32> {
    let mut trace = Vec::new();
    while cpu.pc != end {
        let pc = cpu.pc;
        assert!(trace.len() < 256, "instruction budget exceeded at {pc:#x}");
        trace.push(pc);
        step(cpu, ram).unwrap_or_else(|trap| panic!("at {pc:#x}: {trap:?}"));
    }
    trace
}

// Execute the register table constructor, stopping before any I2C interaction.
fn registers(ram: &mut FlatRam) -> BTreeMap<u16, u32> {
    let mut c = call8(0x42062e48, DRIVER, SNAP);
    run(&mut c, ram, 0x4206302b);
    let mut regs = BTreeMap::new();
    for i in 0..42 {
        let entry = c.get_ar(1) + i * 8;
        let addr = ram.read32(entry + 4).unwrap();
        assert_eq!(addr, SNAP + 2 * i);
        assert!(regs.insert(ram.read16(entry).unwrap(), addr).is_none());
    }
    regs
}

fn milliamps(ram: &mut FlatRam, pc: u32) -> f32 {
    let mut c = call8(pc, SNAP, 0);
    run(&mut c, ram, BASE);
    f32::from_bits(c.get_ar(10))
}

fn data_offset(addr: u32) -> usize {
    assert!((0x3c1c0020..0x3c293d84).contains(&addr));
    0x10020 + (addr - 0x3c1c0020) as usize
}

// Execute the board defaults constructor. Relocate one 12-byte data literal
// into the flat address range. Stop before allocation or driver startup.
fn check_config(ram: &mut FlatRam, image: &[u8]) {
    let mut c = call8(0x42005728, 0, 0);
    run(&mut c, ram, 0x420057ee);
    let src = data_offset(c.get_ar(9));
    ram.mem[0x1c0000..0x1c000c].copy_from_slice(&image[src..src + 12]);
    c.set_ar(9, BASE + 0x1c0000);
    run(&mut c, ram, 0x42005812);
    let config = c.get_ar(1);
    let term = ram.read16(config + 2).unwrap();
    let mv = ram.read16(config + 4).unwrap();
    let ma = ram.read16(config + 6).unwrap();
    assert_eq!((term, mv, ma), (100, 4200, 1050));

    // Arguments from 0x4206557e. Stop before the masked register update.
    let mut adc = cpu(0x42062b7b);
    adc.set_ar(4, ram.read8(config + 16).unwrap().into());
    adc.set_ar(5, ram.read8(config + 47).unwrap().into());
    run(&mut adc, ram, 0x42062b9a);
    assert_eq!(
        (adc.get_ar(11), adc.get_ar(12), adc.get_ar(13)),
        (0x1c9, 0x90, 0)
    );

    // The later voltage and current setters replace the room targets.
    // Replay just the arithmetic between the simulated read and the write.
    let stub = BASE + 0x1c0100;
    ram.write32(stub, stub).unwrap();
    for (start, end, target, old, expected) in [
        (0x42062a11, 0x42062a41, mv, 0x5415, 0x5505),
        (0x42062a77, 0x42062aa4, ma, 0x2008, 0x2288),
    ] {
        let mut setter = cpu(start);
        setter.set_ar(3, target.into());
        setter.set_ar(7, stub);
        ram.write16(SP, old).unwrap();
        run(&mut setter, ram, end);
        assert_eq!(setter.get_ar(13), expected);
    }
    println!("0.6.0 defaults: {mv} mV, {ma} mA, termination {term} mA, ThEn=0");
}

// Begin immediately after the poller's successful snapshot copy. No event
// listener or prior stop timestamp. Stop at the comparison with the old reason.
fn poll(ram: &mut FlatRam) -> (u8, u8, Vec<u32>) {
    let mut c = cpu(0x42062376);
    ram.write32(SP + 164, SNAP).unwrap();
    ram.write8(DRIVER + 262, 0).unwrap();
    ram.write8(DRIVER + 296, 0).unwrap();
    c.set_ar(5, SNAP);
    c.set_ar(6, DRIVER);
    let trace = run(&mut c, ram, 0x42062452);
    (
        ram.read8(DRIVER + 262).unwrap(),
        c.get_ar(4).try_into().unwrap(),
        trace,
    )
}

// Feed both enums to the firmware's diagnostic string selection and resolve
// its flash pointers against the data segment of the same merged image.
fn labels(ram: &mut FlatRam, image: &[u8], state: u8, reason: u8) -> (String, String) {
    let mut c = cpu(0x42063536);
    c.set_ar(11, state.into());
    ram.write8(SP + 145, reason).unwrap();
    run(&mut c, ram, 0x420636c4);
    let mut read = |slot| {
        let addr = ram.read32(SP + slot).unwrap();
        let size = ram.read32(SP + slot + 4).unwrap() as usize;
        let start = data_offset(addr);
        String::from_utf8(image[start..start + size].to_vec()).unwrap()
    };
    (read(244), read(208))
}

// Only replay fast-charge branches whose inputs have been traced. Use a
// fresh snapshot so no values from the synthetic controls leak into a run.
fn replay_history(image: &[u8], rows: &str) {
    let mut ram = FlatRam::new(BASE, 0x200000);
    ram.mem[0x20..0x1b5160].copy_from_slice(&image[0xf0020..0x2a5160]);
    let reg = registers(&mut ram);
    for line in rows.lines() {
        let mut words = line.split_whitespace();
        let ms = words.next().unwrap();
        for r in [0xd6, 0xd7, 0x3a, 0x1c, 0x1d] {
            let raw = u16::from_str_radix(words.next().unwrap(), 16).unwrap();
            ram.write16(reg[&r], raw).unwrap();
        }
        let phase = (ram.read16(reg[&0xd7]).unwrap() >> 8) & 15;
        if !matches!(phase, 1 | 2) {
            println!("{ms} ms: skipping unsupported phase {phase}");
            continue;
        }
        let enabled = ram.read16(reg[&0xd6]).unwrap() & 1 == 0;
        ram.write8(SNAP + 84, enabled.into()).unwrap();
        let prot = ram.read16(reg[&0x3a]).unwrap();
        let current = milliamps(&mut ram, 0x42062e18);
        let avg = milliamps(&mut ram, 0x42062e30);
        let (state, reason, _) = poll(&mut ram);
        let (name, stop) = labels(&mut ram, image, state, reason);
        println!(
            "{ms} ms: {current} mA, average {avg} mA, ProtStatus={prot:04x}: {name}, stop={stop}"
        );
    }
}

fn main() {
    let image = std::fs::read("firmware.bin").unwrap();
    let mut ram = FlatRam::new(BASE, 0x200000);
    ram.mem[0x20..0x1b5160].copy_from_slice(&image[0xf0020..0x2a5160]);
    check_config(&mut ram, &image);
    let reg = registers(&mut ram);
    // Layers 0.2.22, 413275 ms. Only fields shared with the stock snapshot.
    for (r, value) in [
        (0x00, 0),
        (0x07, 0x5440),
        (0x1a, 0xc9fe),
        (0x1b, 0x1bce),
        (0x34, 0x1bce),
        (0x1c, 0x0029),
        (0x1d, 0x02b1),
        (0x28, 0x1a40),
        (0x29, 0x0280),
        (0x2a, 0xca80),
        (0x1cc, 0x5415), // required by the passing Layers profile check
        (0x3e, 0x0600),
        (0x51, 0x0405),
        (0xd6, 0xdd60),
        (0xd7, 0x3200),
        (0xd8, 0x223b),
        (0xd3, 0x0113),
        (0xd4, 0x0964),
    ] {
        ram.write16(reg[&r], value).unwrap();
    }
    ram.write8(SNAP + 84, 1).unwrap(); // model an active enable pin
    ram.write16(reg[&0x3a], 0).unwrap(); // unknown in Layers, varied below
    let current = milliamps(&mut ram, 0x42062e18);
    let avg = milliamps(&mut ram, 0x42062e30);
    assert_eq!((current, avg), (6.40625, 107.65625));
    let (state, reason, path) = poll(&mut ram);
    assert_eq!((state, reason), (3, 0));
    assert!(path.contains(&0x420614b0));
    let (phase, stop) = labels(&mut ram, &image, state, reason);
    assert_eq!(phase, "fast_charge_cv_or_topoff");
    assert_eq!(stop, "none");
    println!("0.6.0: {current} mA, average {avg} mA, assumed ProtStatus=0: {phase}, stop={stop}");

    let values = [0, 1, 41, 60, 63, 64, 65, 639, 640, 641, 689, 960];
    for i in values {
        for avg in values {
            ram.write16(reg[&0x1c], i).unwrap();
            ram.write16(reg[&0x1d], avg).unwrap();
            let (s, r, trace) = poll(&mut ram);
            assert_eq!((s, r), (state, reason));
            assert_eq!(trace, path);
        }
    }
    println!(
        "{} current pairs followed the identical poll path",
        values.len().pow(2)
    );
    ram.write16(reg[&0x1c], 0x0029).unwrap();
    ram.write16(reg[&0x1d], 0x02b1).unwrap();
    for (r, value, expected) in [
        (0x3a, 0x2000, "none"),
        (0x3a, 0x1000, "thermal_fault"),
        (0x3a, 0x4000, "thermal_fault"),
        (0xd7, 0x3600, "timer_fault"),
        (0xd6, 0x9d60, "no_input"),
        (0xd6, 0xdd61, "chgen_low"),
    ] {
        let addr = reg[&r];
        let saved = ram.read16(addr).unwrap();
        ram.write16(addr, value).unwrap();
        let (s, ctrl, _) = poll(&mut ram);
        let (_, stop) = labels(&mut ram, &image, s, ctrl);
        assert_eq!(stop, expected);
        println!("control register {r:#04x} = {value:#06x}: {stop}");
        ram.write16(addr, saved).unwrap();
    }
    if std::path::Path::new("trace.txt").exists() {
        replay_history(&image, &std::fs::read_to_string("trace.txt").unwrap());
    }
}

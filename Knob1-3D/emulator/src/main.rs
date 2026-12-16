use esp_soc::usb_host::UsbHost;
use std::fs::read;
fn main() {
    let mut r = knob::Rig::new(
        &read("../../roms/esp32s3_rev0_rom.elf").unwrap(),
        &read("../../compile/KnobUSB.ino.bootloader.bin").unwrap(),
        &read("../../compile/KnobUSB.ino.partitions.bin").unwrap(),
        &read("../../KnobUSB-experimental.app.bin").unwrap(),
    );
    let mut host = UsbHost::new(&mut r.m);
    host.log = true;
    host.timing.control_timeout_ns = 400_000_000;
    host.enumerate(6_000_000_000).unwrap();
    host.log = false;
    let mut presses = Vec::new();
    for (rr, cc, ms) in [
        (0, 0, 350),
        (3, 1, 30),
        (3, 1, 100),
        (5, 1, 140),
        (3, 7, 30),
        (3, 7, 70),
        (5, 1, 140),
        (4, 6, 30),
        (4, 6, 30),
        (4, 6, 30),
        (4, 6, 140),
        (3, 1, 30),
        (3, 1, 120),
    ] {
        if rr > 0 {
            r.data.borrow_mut().pressed[rr] ^= 1 << cc;
        }
        let until = host.now_ns() + ms * 1_000_000;
        while host.now_ns() < until {
            if let Ok(data) = host.bulk_in(1, 64, 64, 2_000_000) {
                if data.len() == 9 && data[3] != 0 {
                    presses.push((data[1], data[3]));
                }
            }
        }
        let b = r.data.borrow();
        eprintln!(
            "{rr},{cc} scan {} frame {} light {} px {}",
            b.scans,
            b.lcd,
            b.mask.iter().map(|m| m.count_ones()).sum::<u32>(),
            b.screen.iter().filter(|v| **v != 0).count()
        );
    }
    assert_eq!(presses, vec![(0, 4), (0, 34), (3, 104)]);
    assert!(r.data.borrow().lcd >= 4);
    // Test the public enrollment screen over virtual CDC. Never enable power.
    host.control([0x21, 0x22, 3, 0, 1, 0, 0, 0], vec![])
        .unwrap();
    let token = "0123456789abcdef0123456789abcdef";
    let before = r.data.borrow().lcd;
    for (request, response) in [
        (format!("@ASK90 {token}\n"), "Confirm limit=90"),
        (format!("@CONFIRM 000000 {token}\n"), "Approved limit=0"),
    ] {
        host.bulk_out(3, 64, request.into_bytes(), 100_000_000)
            .unwrap();
        let reply = host.bulk_in(4, 64, 64, 400_000_000).unwrap();
        assert_eq!(std::str::from_utf8(&reply).unwrap().trim(), response);
        let until = host.now_ns() + 180_000_000;
        while host.now_ns() < until {
            let _ = host.bulk_in(1, 64, 64, 2_000_000);
        }
    }
    assert!(r.data.borrow().lcd >= before + 2);
    eprintln!(
        "{} instructions, switch and display tests passed",
        r.m.insns()
    );
}

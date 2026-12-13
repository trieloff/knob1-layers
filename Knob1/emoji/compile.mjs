// Convert Noto Emoji into firmware-native 24 x 24 RGB565 sprites on black.
// Run with node compile.mjs /path/to/optional/png-cache
import {execFileSync} from "node:child_process";
import {existsSync, readFileSync, writeFileSync} from "node:fs";
import {join} from "node:path";
const keys = JSON.parse(readFileSync(new URL("./keys.json", import.meta.url)));
let source = `// Generated from Google Noto Emoji. Copyright Google LLC, Apache 2.0.
// Resampled, composited on black and packed into RGB565 by emoji/compile.mjs.
#pragma once
#include <stdint.h>
namespace screen {
constexpr uint16_t emojiArt[][24][24] = {
`;
for (const [key, symbol] of keys) {
  const code = symbol.codePointAt(0).toString(16);
  const local = process.argv[2] && join(process.argv[2], code + ".png");
  const png = local && existsSync(local) ? readFileSync(local) :
    execFileSync("curl", ["-fsSL", "https://fonts.gstatic.com/s/e/notoemoji/latest/" + code + "/128.png"]);
  const bytes = execFileSync("magick", ["png:-","-background","black","-alpha","remove",
    "-resize","24x24","-depth","8","rgb:-"], {input:png});
  if (bytes.length!==24*24*3) throw Error(key);
  source += "  { // " + key + " " + symbol + "\n";
  for(let y=0;y<24;y++) {
    const row = [];
    for(let x=0;x<24;x++) {
      const i=3*(y*24+x);
      row.push("0x"+((bytes[i]>>3)<<11|(bytes[i+1]>>2)<<5|bytes[i+2]>>3).toString(16).padStart(4,'0'));
    }
    source += "    {" + row.join(",") + "},\n";
  }
  source+="  },\n";
}
source+="};\n} // namespace screen\n";
writeFileSync(new URL("../KnobUSB/EmojiArt.h",import.meta.url), source);

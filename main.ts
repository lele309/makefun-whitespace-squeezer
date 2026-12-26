import * as fs from 'fs';
const name = fs.readdirSync('/input')[0];
const buf = fs.readFileSync('/input/' + name);
const out = Buffer.allocUnsafe(buf.length);
let o = 0;
let pending = 0;
let lineStart = 1;
const len = buf.length;
for (let i = 0; i < len; i++) {
  const b = buf[i];
  if (b > 32 || (b !== 32 && b !== 9 && b !== 10)) {
    if (pending) { out[o++] = 32; pending = 0; }
    lineStart = 0;
    out[o++] = b;
  } else if (b === 10) {
    pending = 0;
    lineStart = 1;
    out[o++] = b;
  } else if (!lineStart) {
    pending = 1;
  }
}
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', out.subarray(0, o));

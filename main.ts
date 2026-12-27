import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const entryName = readdirSync('/input')[0];
const data = readFileSync('/input/' + entryName);
let writeAt = 0;
let mode = 0;
const total = data.length;
for (let readAt = 0; readAt < total; readAt++) {
  const byte = data[readAt];
  if (byte === 32 || byte === 9) {
    if (mode === 1) mode = 2;
  } else if (byte === 10) {
    data[writeAt++] = 10;
    mode = 0;
  } else {
    if (mode === 2) data[writeAt++] = 32;
    mode = 1;
    data[writeAt++] = byte;
  }
}
writeFileSync('/output/' + entryName.slice(0, -2) + 'out', data.subarray(0, writeAt));

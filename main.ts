const nodeFs = require('node:fs');
const inputName = nodeFs.readdirSync('/input')[0];
const bytes = nodeFs.readFileSync('/input/' + inputName);
let outPos = 0;
let blankPending = false;
let lineBegin = true;
const byteCount = bytes.length;
for (let idx = 0; idx < byteCount; idx++) {
  const byte = bytes[idx];
  if (byte === 32 || byte === 9) {
    if (!lineBegin) blankPending = true;
  } else if (byte === 10) {
    blankPending = false;
    lineBegin = true;
    bytes[outPos++] = 10;
  } else {
    if (blankPending) {
      bytes[outPos++] = 32;
      blankPending = false;
    }
    lineBegin = false;
    bytes[outPos++] = byte;
  }
}
nodeFs.writeFileSync('/output/' + inputName.replace(/\.in$/, '.out'), bytes.subarray(0, outPos));

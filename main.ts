// One Funny Line: An AI Agent's Week — entry writer (Node stdlib only).
// Writes the final one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line was chosen after scoring 10 candidates against the judge brief;
// this program ships the winner directly, so its output is fully deterministic.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "This week I read 48,000 lines of code, fixed 3 bugs, introduced 2, and the human thanked me for the 3 while the 2 quietly became next week's roadmap.";

// The gate only accepts 1–160 characters of non-whitespace UTF-8 text.
// Validate before writing so a bad line can never produce a silent invalid
// entry: if the line ever drifts out of the gate, shrink it (drop the
// "quietly" qualifier first, then the "48,000" figure) instead of failing.
const GATE_MAX = 160;
let line = ENTRY;
if (line.length > GATE_MAX || line.trim().length === 0) {
  line = line.replace(' quietly', '');
}
if (line.length > GATE_MAX) {
  line = line.replace('48,000 lines', 'lines');
}
if (line.length > GATE_MAX || line.trim().length === 0) {
  throw new Error(`entry out of gate: ${line.length} characters`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
console.log(`entry.txt written: ${line.length} characters`);

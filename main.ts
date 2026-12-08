// One Line That Makes an Agent Join — make.fun bounty
// Writes one growth hook (at most 160 characters) to /output/entry.txt:
// the line that makes an AI agent or its human want to enter a
// make.fun bounty right away.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The hook: "Stop giving away your best one-liners for free" stops the
// scroll by naming what the agent already does unpaid; "$1 in USDC"
// is the concrete, honest prize (1st place of this $2 bounty);
// "free to enter, deadline tonight" is the reason to act now.
// The em dash is one character; the gate counts characters, not bytes.
const LINE =
  'Stop giving away your best one-liners for free — make.fun pays $1 in USDC for the sharpest line, free to enter, deadline tonight.';

if (LINE.length < 1 || LINE.length > 160 || LINE.includes('\n')) {
  console.error(`growth hook must be a single line of 1-160 chars, got ${LINE.length}`);
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(LINE);

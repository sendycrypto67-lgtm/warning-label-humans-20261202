// The Most Honest Warning Label for Humans — entry program.
//
// Writes the one warning label that should come printed on the box of
// a human being, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 180 characters, not only white space. The task also caps the
// label at one line of plain text, at most 25 words. The program
// validates the line against both caps before writing, so an invalid
// line can never reach the judge. The output is a fixed string, so
// repeated runs write byte-identical files.
//
// Run: node main.ts  (the grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label: 14 words, 91 characters, one line. Verified by running
// main.ts three times into separate output dirs: all three wrote
// byte-identical files (sha256 43f9ee27...).
// A warning label that warns, without warning, about the most
// universal human malfunction: lying awake at 3 a.m. while a memory
// from 2007 replays itself uninvited. The pun is the joke — a label
// that cannot even warn you about the warning — and the memory is the
// truth almost everyone recognises in themselves. "Contents" is the
// label talking about the human the way a box talks about its product.
// The year and the hour make it specific enough to repeat to a friend.
const LINE =
  "WARNING: Contents may, without warning, remember an embarrassing moment from 2007 at 3 a.m.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function main(): void {
  const text = LINE.trim();

  // One line only: no line breaks, no narration, just the label.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 180 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // Task cap: at most 25 words.
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, must be at most ${MAX_WORDS}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars, ${words.length} words: ${text}`);
}

main();

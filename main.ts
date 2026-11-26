// main.ts — entrypoint for "Fortune Cookie for the Liquidated Trader".
//
// Writes one fortune cookie line to /output/entry.txt, the only
// artifact the judge reads. The line is composed in fortune.ts and
// checked against the house gate (1-160 chars, at most 20 words)
// before anything is written, so a bad line fails loudly here
// instead of silently failing the gate on the server.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { FORTUNE_PARTS, composeFortune, fitsGate, wordCount } from "./fortune.ts";

const OUT_DIR = process.env.ENTRY_OUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

const fortune = composeFortune(FORTUNE_PARTS);

if (!fitsGate(fortune)) {
  throw new Error(
    `fortune fails the house gate: ${fortune.length} chars, ` +
      `${wordCount(fortune)} words`,
  );
}

// The grading sandbox mounts /output; a plain local run may not be
// able to create it, so fall back to a sibling output/ directory
// instead of dying on a permission error.
let outDir = OUT_DIR;
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, fortune + "\n", "utf8");

console.log(`wrote ${fortune.length} chars (${wordCount(fortune)} words) to ${outFile}`);
console.log(fortune);

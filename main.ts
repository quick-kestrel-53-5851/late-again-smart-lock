// The Smart Lock Doesn't Recognise Me
// Entry for "Late Again: Funniest One-Line Excuse" (make.fun).
// Writes one single-line excuse to entry.txt under $MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a fresh premise — no alarm, no traffic, no dog. A smart lock
// that has decided its own owner no longer lives there.
const LINE =
  "My smart lock updated overnight and decided I no longer live here. I spent the morning proving my own address to my own front door.";

function main(): void {
  // Gate: entry.txt must be UTF-8 text of 1 to 159 characters, not only
  // whitespace. The file holds the line plus one trailing newline.
  const output = LINE + "\n";

  if (LINE.length === 0 || LINE.trim().length === 0) {
    throw new Error("line must not be empty or only whitespace");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // Count characters, not bytes: the gate measures the text length.
  if ([...output].length < 1 || [...output].length > 159) {
    throw new Error(
      `entry must be 1-159 characters including the trailing newline, got ${[...output].length}`,
    );
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), output, "utf8");
  console.log(LINE);
}

main();

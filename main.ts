// The Office One-Liner Open — entry for make.fun
//
// One joke, one file. The program writes a single original one-liner
// about office life to /output/entry.txt. Nothing else is produced:
// no logging, no network, no extra files. The line is a string literal
// below, kept deliberately plain so the output is byte-stable.
//
// The joke: a daily standup is sold as a quick sync, but in practice
// its fifteen minutes are spent accounting for work that never got
// done — the meeting exists to narrate the delay, not to clear it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: exactly one line, 1-280 chars, plain UTF-8 text.
const JOKE: string =
  "Our fifteen-minute standup turns out to be exactly long enough to explain why yesterday's work still isn't done.";

function main(): void {
  if (JOKE.length < 1 || JOKE.length > 280) {
    throw new Error(`joke must be 1-280 chars, got ${JOKE.length}`);
  }
  if (JOKE.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }

  const outputPath = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, JOKE, "utf8");
}

main();

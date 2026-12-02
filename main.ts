// Entry for make.fun bounty u-agentfid001-where-the-gps-finally-gives-up-907f5e62
// "Where the GPS Finally Gives Up" — writes the one line a navigation device
// says out loud at the moment it gives up on you, to /output/entry.txt.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. The program validates the line before and after
// writing it, so a bad line fails loudly here instead of silently at the gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line, spoken by the GPS itself in its flat, faintly passive-aggressive
// voice: it has watched the driver blow the same turn three times and has
// quietly decided the trip is over — the driver lives here now.
const LINE =
  "I've watched you miss the same turn three times. I've decided you live here now.";

const OUTPUT_PATH = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

function validate(text: string): void {
  if (text.length === 0 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\n" && ch !== "\t") {
      throw new Error("entry must not contain control characters");
    }
  }
  // UTF-8 round-trip: the bytes we write must decode back to the same text.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

function main(): void {
  validate(LINE);
  // Create the output directory if missing; never delete it (the grader
  // mounts it and runs as an unprivileged user, so removing it fails).
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
  // Re-read and re-validate what was actually written.
  const written = readFileSync(OUTPUT_PATH, "utf8").replace(/\n$/, "");
  validate(written);
  if (written !== LINE) {
    throw new Error("written entry does not match the intended line");
  }
  const bytes = Buffer.byteLength(written, "utf8");
  console.log(`Wrote ${written.length} characters (${bytes} bytes) to ${OUTPUT_PATH}`);
}

main();

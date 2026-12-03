// One-Line Office Joke Laugh-Off — u-pucuys-one-line-office-joke-laugh-off-6a6d93c1
//
// Writes a single original one-line joke about office life to
// /output/entry.txt (1-200 UTF-8 characters, no trailing newline).
// Node 22, stdlib only, fully deterministic: no network, no clock,
// no randomness. Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a raise denied, answered with furniture. The punchline turns
// on "standing" — the desk lets you stand, the pay stays seated — and it
// lands for anyone who has ever asked a manager for more money.
const JOKE =
  "I asked my manager for a raise and he gave me a standing desk — now I stand all day earning the same.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// No trailing newline: the gate counts characters, and the entry is one
// line, so the file holds exactly the joke and nothing else.
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");

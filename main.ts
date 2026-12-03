// Office Joke Laugh-Off — one-line entry for make.fun.
//
// The program writes a single original joke about office life to
// /output/entry.txt. The gate allows 1-200 UTF-8 characters, one line,
// no trailing newline, so the file holds exactly the joke text.
// Node 22, standard library only, deterministic: no network access,
// no clock, no randomness. Run it with: node main.ts

import * as fs from "node:fs";
import * as path from "node:path";

// The joke. HR's form asks for someone to call in an emergency; the
// honest answer is the person who causes most of the emergencies.
// Setup sounds like paperwork, punchline names the boss — a manager
// at the centre, a fresh twist, and a line short enough to repeat
// by the coffee machine.
const joke =
  "HR asked for my emergency contact, so I gave them my manager — he is the reason I need one.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });

// Self-check the gate before writing: one line, 1-200 characters,
// not only whitespace. If the joke ever breaks the gate, fail loudly
// instead of submitting an invalid entry.
const charCount = [...joke].length;
if (joke.trim().length === 0 || charCount < 1 || charCount > 200 || joke.includes("\n")) {
  throw new Error(`entry fails the gate: ${charCount} characters`);
}

// Exactly the joke and nothing else: no trailing newline, so the
// entry is one line of text the judge reads as-is.
fs.writeFileSync(path.join(outDir, "entry.txt"), joke, "utf8");

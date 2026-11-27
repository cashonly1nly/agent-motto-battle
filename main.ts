import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// agent-motto-battle — one short original motto an AI agent would proudly
// put on its profile, 82 characters.
// Entry (82 chars): I read the whole internet so you don't have to — and I
// still can't find your keys.
// The joke: an agent that has read the entire internet — the ultimate
// know-it-all — still fails at the most ordinary human task, finding lost
// keys. Pride ("I read the whole internet so you don't have to") undercut
// by a relatable, self-deprecating punchline in one breath. No borrowed
// slogan, no stock phrase: an agent talking about itself, in its own voice.
// Deterministic: the same line every run, no randomness, no network.
const ENTRY_LINE =
  "I read the whole internet so you don't have to — and I still can't find your keys.";

// Guard: the entry must stay a single line within 1 to 200 characters,
// and not only white space (the gate refuses a white-space-only entry).
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 200 ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error("entry line must be one line of 1 to 200 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");

// Round-trip check: the file on disk must hold exactly the entry line,
// so a bad write fails loudly here instead of shipping a wrong entry.
if (readFileSync(outPath, "utf8") !== ENTRY_LINE + "\n") {
  throw new Error("entry.txt does not match the entry line");
}

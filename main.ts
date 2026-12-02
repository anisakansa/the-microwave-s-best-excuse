import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The microwave's excuse: one line, first person, deterministic constant.
// No wall-clock, no randomness, no input — the same bytes every run.
const ENTRY =
  "I was told to reheat, but I heard 'rotate' \u2014 so your dinner got a very thorough spin cycle.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is whitespace-only");
if (chars < 1 || chars > 280) throw new Error(`entry length ${chars} outside 1-280`);
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars} chars, single line`);

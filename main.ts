import assert from "node:assert";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You open me at 2 a.m. like new food spawns in here, but all you've given me is soup that's seen three Mondays and milk that's now a science project.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

assert.ok(
  LINE.length >= MIN_LENGTH,
  `LINE must be non-empty (measured ${LINE.length} characters, need at least ${MIN_LENGTH})`,
);
assert.ok(
  LINE.length <= MAX_LENGTH,
  `LINE must be at most ${MAX_LENGTH} characters (measured ${LINE.length})`,
);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);

// The Dinner Table Argument Line: writes a single original one-line
// unpopular food opinion (at most 180 characters) to entry.txt.
// The line is a fixed string: no randomness, no network, no clock, so
// the program is fully deterministic and writes byte-identical output
// on every run. The output directory comes from MAKEFUN_OUTPUT_DIR,
// falling back to a local out/ directory for manual runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, under the 180-character gate.
// It reads as a straight steak opinion until the final clause, where
// the sauce stops being a topping and becomes the failed steak's
// apology letter — the turn the whole line is built around.
const LINE =
  "If your steak needs sauce, the steak failed, and the sauce is only its apology letter.";

// The gate from the bounty rules: entry.txt must hold 1 to 180
// characters of UTF-8 text. The cap lives in one named constant so
// the guard below and the note above the entry can never drift apart.
const MAX_CHARS = 180;

// Guard: fail loudly on anything outside 1..MAX_CHARS (or blank),
// instead of writing an entry the sealed scorer would refuse.
function checkLine(line: string): void {
  if (line.length > MAX_CHARS || line.trim().length === 0) {
    throw new Error(
      `entry length ${line.length} is outside 1..${MAX_CHARS} characters`,
    );
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
// Write the line exactly, with no trailing newline, so the file holds
// precisely the one sentence the judge reads.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

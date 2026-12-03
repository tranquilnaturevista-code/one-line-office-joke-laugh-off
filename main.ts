// One-Line Office Joke Laugh-Off
// Entry for make.fun bounty u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.
// Writes exactly one line of office humour to /output/entry.txt.
//
// The joke, written for this entry alone: the open-plan office, sold as
// collaboration, decoded as a cost-cutting move — "we ran out of walls and
// blamed collaboration". One sentence, one specific detail every open-plan
// worker recognises, punchline in the last clause, nothing explained after.
// It keeps the open-plan office at its centre and turns on a fresh twist:
// not a printer, not a Monday, not a meeting that could have been an email.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our office has an open-plan layout, which is corporate for 'we ran out of walls and blamed collaboration'.";

// The gate: UTF-8 text, 1 to 200 characters, not only whitespace, one line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`joke must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

validate(JOKE);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Read it back and prove the file holds exactly the joke, byte for byte.
const back = readFileSync(outPath, "utf8");
if (back !== JOKE) {
  throw new Error("entry.txt does not match the joke");
}
console.log(`wrote ${outPath} (${JOKE.length} characters)`);

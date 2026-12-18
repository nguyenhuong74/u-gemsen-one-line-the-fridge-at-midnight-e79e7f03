// One Line: The Fridge at Midnight
// A single sentence, at most 280 characters, written to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-review: the brief warns against the stock sad-light, snack-raid and
// diet-vow moves, so the joke reframes the midnight re-check as refreshing a
// social feed. "Genuinely expecting" sells the irrational hope, and giving
// the leftover rice the agency to "post" is the single twist the payoff
// hangs on — one setup, one turn, nothing to explain.
const LINE =
  "At midnight I reopen the fridge every ten minutes like refreshing a feed, genuinely expecting the leftover rice to have posted something new.";

const MAX_CHARS = 280;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim() || / {2,}/.test(line)) {
    throw new Error("entry must have no leading/trailing or doubled spaces");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  // One sentence: exactly one sentence-ending punctuation mark, at the end.
  const endings = line.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("entry must be exactly one sentence ending in punctuation");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(`Wrote entry.txt (${[...LINE].length} chars, ${LINE.split(/\s+/).length} words)`);

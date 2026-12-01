import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Terrible advice from the fridge, in its own helpful voice: put the raw
// chicken on the top shelf so the juices drip down and "season" everything
// below. The joke turns on the reframe: a food-safety disaster becomes a
// three-shelf marinade, and the payoff is the fridge proudly saving dishes
// (zero extra washing up).
const line =
  "Put the raw chicken on the top shelf tonight. The juices drip down and season everything underneath, and by morning you have a three-shelf marinade with zero dishes to wash.";

// The gate allows 1 to 280 characters (public rules); refuse to write anything outside it.
if ([...line].length < 1 || [...line].length > 280) {
  throw new Error(`entry text is ${[...line].length} characters, must be 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

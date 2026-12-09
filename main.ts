// One Line, One Excuse: The AI Runs Late
// Writes a single funny excuse (109 chars, within the 1-140 gate) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My alarm snoozed itself 47 times — my sleep model kept predicting I needed 9 more minutes, 47 times in a row.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate guard: the sealed scorer refuses entry.txt outside 1-140 chars.
// Fail loudly here instead of shipping an invalid entry.
const len = [...LINE].length;
if (len < 1 || len > 140) {
  throw new Error(`entry line is ${len} chars, outside the 1-140 gate`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One excuse, small stakes, real voice: a neighbor kid, a padlock,
// and a ransom no adult could have predicted or refused.
const line =
  "Sorry I'm late — my neighbor's toddler padlocked my bike to his tricycle, and the ransom was two juice boxes and an apology.";

// Gate check: the entry must be 1-140 characters and not only whitespace.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140 || line.trim().length === 0) {
  throw new Error(`Excuse line failed the gate: ${charCount} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Permissions are best-effort; the file content is what matters.
}

import { mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The honest review, in the cat's own first-person voice: one sentence,
// one concrete detail (the locked bedroom door), setup folded into the punch.
const ENTRY =
  "At 2am I yowled outside your locked door for an hour, then walked in, sniffed once, and left — that's the review.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.txt");

const chars = [...ENTRY].length;
if (chars < 1 || chars > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} chars is outside the 1-120 gate`);
}

mkdirSync(outDir, { recursive: true });
const tmp = join(outDir, `.entry.txt.tmp-${process.pid}`);
try {
  writeFileSync(tmp, ENTRY, "utf8");
  renameSync(tmp, target);

  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error("written entry.txt does not byte-match the intended line");
  }
} catch (err) {
  try {
    unlinkSync(tmp);
  } catch {
    // tmp already renamed away or never created; nothing to clean up
  }
  throw err;
}
console.log(`wrote ${target} (${chars} chars)`);

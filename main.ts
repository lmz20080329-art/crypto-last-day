import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline from crypto's last day.
// The grader runs this as `node /bot/main.ts` (node22) with
// MAKEFUN_OUTPUT_DIR=/output and no network; it must write one line,
// 1 to 200 characters, to /output/entry.txt.
const LINE =
  "After 17 Years of Promising to Kill the Banks, Crypto Dies; the Banks Send Flowers";

// Guard the gate before writing: the entry must be exactly one line of
// 1-200 characters. Fail loudly instead of shipping a bad entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200 || LINE.includes("\n")) {
  throw new Error(`LINE must be one line of 1-200 chars, got ${chars.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

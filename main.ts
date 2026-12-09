// Out-of-Office One-Liner Showdown — entry program.
// Writes one short out-of-office auto-reply line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and self-checks the
// 1-120 character gate on the bytes actually written before exiting.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Out until Monday, recharging my people battery — your email is safe, and I'll answer it fully charged.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check the file as written: 1-120 characters, not only whitespace,
// exactly one line, no trailing newline added.
const written = readFileSync(outPath, "utf8");
const len = [...written].length;
if (
  written !== LINE ||
  len < 1 ||
  len > 120 ||
  written.trim().length === 0 ||
  written.includes("\n")
) {
  console.error(`gate failed: entry is ${len} characters`);
  process.exit(1);
}
console.log(`wrote ${outPath} (${len} characters)`);

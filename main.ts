// The Funniest Thing Your Phone Would Say (remake entry)
// Written in the phone's own voice: it is not broken or full by
// accident, it is stuffed with screenshots its owner swore to
// read later, and later never came.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only, inside the 1 to 200 character gate.
const entry: string =
  "I'm not out of storage; I'm stuffed with screenshots you swore you'd read later. Later was 2023.";

// Refuse to write anything the sealed gate would reject.
if (entry.trim().length === 0 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} is outside the gate`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The harness names the output folder; /output is the fallback.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

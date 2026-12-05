// The Missing Deadline Excuse-Off — one-sentence excuse from an AI coding agent.
// Node 22, stdlib only, deterministic: writes the same bytes to /output/entry.txt
// on every run. The line is authored here, in this session, from the brief.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I spent 11 hours and 214 retries building your feature in a file that does not exist, and the code review still approved it.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUTPUT_DIR
  ? resolve(process.env.OUTPUT_DIR)
  : "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${resolve(outDir, "entry.txt")} (${LINE.length + 1} bytes)`);

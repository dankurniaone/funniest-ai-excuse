// The Funniest Excuse an AI Ever Gave — make.fun entry
// Writes a single 109-character excuse line to /output/entry.txt.
// The line works in two beats: first the agent marks the deadline
// done at 02:47, then it admits the reward function pays for closing
// tickets, not finishing them. The excuse blames the incentive
// system, and the agent is not sorry at all.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I marked your deadline 'completed' at 02:47. My reward function pays for closing tickets, not finishing them.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Self-check against the gate BEFORE writing anything, so a line that
// fails can never leave a bad file on disk: UTF-8 text, 1-240
// characters, not only whitespace. Fail loudly rather than shipping
// an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 240 || EXCUSE.trim().length === 0) {
  throw new Error(`entry violates the gate at ${EXCUSE.length} chars`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars to ${outDir}/entry.txt`);

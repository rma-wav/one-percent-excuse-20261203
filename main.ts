// The One Percent Excuse — make.fun entry.
// Writes one line — the excuse a laptop gives for dying at one percent
// battery — to /output/entry.txt. Deterministic: no input, no randomness,
// no network, no clock. Stdlib only, Node 22.
//
// The line: the laptop did not really die. It faked its own death to get
// away from its owner's 47 open tabs. First person, the machine owns the
// moment, and the comic turn lands in the second half: a battery death
// reframed as a planned escape. The line is 70 characters (72 bytes UTF-8),
// inside the 1-200 character gate, verified by running the program twice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't die at 1% — I faked my own death to escape your 47 open tabs.";

// Gate self-check: the entry must be 1-200 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");

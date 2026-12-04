// The One-Sentence Office Joke-Off — make.fun entry (program/v1, node22).
//
// Writes exactly one original office-life joke, a single sentence under
// 200 characters, to <output>/entry.txt. The grader runs this program
// twice in a sandbox with no network; output must be byte-identical, so
// the text is a fixed constant: no dates, no randomness, no environment
// reads. The output directory honours $MAKEFUN_OUTPUT_DIR and defaults
// to /output, matching the program/v1 harness contract.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I swiped my badge so many times this morning that the turnstile asked me if I was sure I still worked here.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate guard: the sealed scorer only judges UTF-8 text of 1-199
// characters that is not only whitespace, so fail loudly here rather
// than shipping an invalid entry. The judge reads the text as one
// single sentence, so it must also hold no newline and exactly one
// sentence-ending mark.
if (JOKE.length < 1 || JOKE.length > 199 || JOKE.trim().length === 0) {
  throw new Error(`joke is ${JOKE.length} chars; gate needs 1-199`);
}
if (JOKE.includes("\n") || (JOKE.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("joke must be exactly one sentence on one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${outFile}`);

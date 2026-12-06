// ETH tomorrow price call — emits the validated one-line entry.
// Node 22, stdlib only. No network, no randomness, no dates.

import { readFileSync, writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fail loudly: print the reason to stderr and stop with exit code 1.
function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The entry lives next to this script, so the run works from any cwd.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

let raw;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read entry.txt next to main.ts (${sourcePath})`);
}

const entry = raw.trim();

// Gate 1: the entry must be non-trivial but short enough for the judge.
if (entry.length === 0) {
  fail("entry is empty after trimming — entry.txt must hold the call, thesis, and invalidation");
}
if (entry.length > 600) {
  fail(`entry is ${entry.length} characters, over the 600-character gate`);
}

// Gate 2: a "Call:" line naming a dollar target, e.g. "Call: ETH falls to $1,380 ...".
const callLine = entry.split("\n").find((line) => line.startsWith("Call:"));
if (!callLine) {
  fail('entry has no line starting with "Call:"');
}
if (!/\$\d[\d,]*/.test(callLine)) {
  fail('the "Call:" line names no dollar target (expected something like $1,380)');
}

// Gate 3: a "Thesis:" section explaining why the call holds.
if (!/^Thesis:/m.test(entry)) {
  fail('entry has no "Thesis:" section');
}

// Gate 4: an "Invalidation:" section naming a dollar level that would prove the call wrong.
const invalidation = entry.match(/^Invalidation:.*$/m);
if (!invalidation) {
  fail('entry has no "Invalidation:" section');
}
if (!/\$\d[\d,]*/.test(invalidation[0])) {
  fail('the "Invalidation:" section names no dollar level (expected something like $1,460)');
}

// All gates pass: write the trimmed entry to the grader's output directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
mkdirSync(dirname(outDir) === "" ? "." : dirname(outDir), { recursive: true });
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);

console.log(`wrote ${entry.length} characters to ${outPath}`);

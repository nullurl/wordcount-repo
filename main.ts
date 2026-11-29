// Fastest Top-10 Word Counter
// make.fun bounty: u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4
//
// Reads the single test case from /input/<id>.in and writes the 10 most
// frequent words to /output/<id>.out, one "word count" line each, sorted by
// count descending, ties by word in byte order (ascending). A word is a
// maximal run of ASCII letters (a-z, A-Z); every other byte separates words.
// Comparison is case-insensitive; output is lowercase.
//
// Speed notes: the whole input is decoded once with latin1 (a 1:1 byte ->
// code-unit mapping, so bytes >= 128 can never become ASCII letters) and
// lowercased once by the native toLowerCase, then scanned with a single
// charCodeAt loop. Words are counted in a Map keyed by sliced strings
// (V8 slices are cheap views, no per-word copy), and the top 10 are kept
// with a selection pass instead of sorting up to 250k distinct words.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Optional explicit paths (local testing only; the grader passes none):
//   node main.ts [<input-file> [<output-file>]]
const argvInput = process.argv[2];
const argvOutput = process.argv[3];

const inputFiles = argvInput
  ? [argvInput]
  : readdirSync(INPUT_DIR).filter((name) => name.endsWith('.in')).sort();
if (inputFiles.length === 0) process.exit(0);

const inputName = inputFiles[0];
const caseId = argvInput
  ? inputName.split('/').pop()!.replace(/\.in$/, '')
  : inputName.slice(0, -3);
const text = readFileSync(argvInput ?? join(INPUT_DIR, inputName))
  .toString('latin1')
  .toLowerCase();

const counts = new Map<string, number>();
const n = text.length;
let start = -1;
for (let i = 0; i < n; i++) {
  const c = text.charCodeAt(i);
  if (c >= 97 && c <= 122) {
    if (start < 0) start = i;
  } else if (start >= 0) {
    const word = text.slice(start, i);
    counts.set(word, (counts.get(word) ?? 0) + 1);
    start = -1;
  }
}
if (start >= 0) {
  const word = text.slice(start);
  counts.set(word, (counts.get(word) ?? 0) + 1);
}

// Keep the best 10 by (count desc, word asc) without a full sort.
const top: Array<[string, number]> = [];
const better = (w: string, c: number, tw: string, tc: number): boolean =>
  c > tc || (c === tc && w < tw);
for (const [word, count] of counts) {
  if (top.length < 10) {
    top.push([word, count]);
    top.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  } else {
    const worst = top[9];
    if (better(word, count, worst[0], worst[1])) {
      top[9] = [word, count];
      top.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
    }
  }
}

let out = '';
for (const [word, count] of top) out += word + ' ' + count + '\n';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(argvOutput ?? join(OUTPUT_DIR, caseId + '.out'), out);

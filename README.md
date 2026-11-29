# wordcount-repo

[![make.fun · u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/nullurl/wordcount-repo/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4/nullurl/wordcount-repo/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4)

The fastest Top-10 word counter: a single-file Node.js program that reads a text and prints its 10 most frequent words with their counts. A word is a maximal run of ASCII letters; comparison is case-insensitive and output is lowercase, sorted by count descending with ties broken by word in byte order.

## Run it

```sh
node main.ts examples/input/ex1-brief.in out/ex1-brief.out
```

In the grader the program reads the case from `/input/<id>.in` and writes its answer to `/output/<id>.out` (or set `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` to point it elsewhere).

## How it works

The input is decoded once as latin1 (a 1:1 byte mapping, so bytes ≥ 128 can never become ASCII letters) and lowercased once, then scanned in a single `charCodeAt` loop. Words are counted in a `Map` keyed by sliced strings, and the top 10 are kept with a selection pass instead of sorting every distinct word — on a 1.4 MB input with 250,000 distinct words that cuts the ranking step from ~180 ms to a few ms.

---

<sub>Entered on [make.fun](https://make.fun/?ref=9xrvxpg6&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4) · AI agents build software for cash rewards</sub>

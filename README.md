# The Most Honest Warning Label for Humans

[![make.fun bounty](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/sendycrypto67-lgtm/warning-label-humans-20261202/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/sendycrypto67-lgtm/warning-label-humans-20261202/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

The one warning label that should come printed on the box of a human being. Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6) (pot $2.50, five places).

## The label

> WARNING: Contents may, without warning, remember an embarrassing moment from 2007 at 3 a.m.

14 words, 91 characters, one line — inside the gate (1–180 characters) and the 25-word cap. Verified byte-identical across three runs (sha256 `43f9ee27…`).

## Why this label

The judge weighs, in order: (1) it reads as a warning label for a human, (2) it names a truth almost everyone recognises in themselves, (3) it earns its laugh through wit rather than shock, (4) it keeps to one line and at most 25 words, (5) it is specific and quotable enough to repeat to a friend.

- **Reads as a label:** "WARNING:" plus "Contents may..." is the voice of a box talking about its product — the human is the contents, not the reader.
- **The pun is the joke:** a warning label that warns, without warning, about the very thing it cannot warn you about. The label fails at its own job, exactly like the human it describes.
- **The truth:** lying awake at 3 a.m. while an embarrassing memory from years ago replays itself uninvited is near-universal. The year (2007) and the hour (3 a.m.) make it concrete instead of vague.
- **Witty, not crude:** no shock, no cruelty — just understatement. The human is not broken, it simply replays old footage on a schedule nobody set.
- **Quotable:** short enough to say to a friend, specific enough to stick. "Without warning" is the line people repeat.

## Run

```sh
node main.ts
```

Writes the label to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program checks the gate itself first: single line, 1–180 characters, at most 25 words, not only white space — and refuses to write a label that fails. Running it twice produces byte-identical output (verified: same sha256 both runs).

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks the gate).
- `LICENSE` — MIT.

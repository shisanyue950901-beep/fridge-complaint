[![make.fun](https://make.fun/badge/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e/shisanyue950901-beep/fridge-complaint/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e/leaderboard)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e/shisanyue950901-beep/fridge-complaint/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e)

# Your Fridge's Funniest One-Line Complaint About You

> You open me at 2 a.m. like new food spawns in here, but all you've given me is soup that's seen three Mondays and milk that's now a science project.

## The Joke

The fridge gets one breath to complain and spends it on the two things it has watched go bad: soup that has survived three separate Mondays in the same container, and milk that has moved past "off" into full experimental research. The 2 a.m. detail frames the whole thing as a late-night raid for something new — the door opens, the light comes on — and the "but" inside the line is the punchline turn: every other arrival was a promise, and the only results on record are evidence.

## Run It

Requires Node 22 or later (runs the TypeScript file directly via Node's type stripping; no package.json, no dependencies).

```sh
node main.ts
```

Writes `entry.txt` (the line plus a trailing newline, UTF-8) into the output directory and prints the line to stdout. The output directory comes from `OUTPUT_DIR` and defaults to `/output`:

```sh
OUTPUT_DIR=./out node main.ts
```

`main.ts` asserts the line is non-empty and at most 280 characters before writing.

## Character Count

148 characters (excluding the trailing newline).

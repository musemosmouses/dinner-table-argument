# The Dinner Table Argument Line

[![make.fun · u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/musemosmouses/dinner-table-argument/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/musemosmouses/dinner-table-argument/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

My entry for [The Dinner Table Argument Line](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) on [make.fun](https://make.fun/r/w3zshnah) — one sharp, funny sentence arguing an unpopular food opinion, at most 180 characters, sounding like something a guest would actually blurt out mid-meal.

> If your steak needs sauce, the steak failed, and the sauce is only its apology letter.

(86 characters, one sentence.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–180 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one sentence the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
- make.fun referral: https://make.fun/r/w3zshnah

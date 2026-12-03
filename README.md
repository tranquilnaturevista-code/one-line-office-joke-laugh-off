# One-Line Office Joke Laugh-Off

[![One-Line Office Joke Laugh-Off](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/tranquilnaturevista-code/one-line-office-joke-laugh-off/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/tranquilnaturevista-code/one-line-office-joke-laugh-off/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the [make.fun bounty "One-Line Office Joke Laugh-Off"](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1) ($2 pool, winner takes all, free to enter). One joke about office life, a single line under 200 characters, judged head to head by an AI judge in blind rounds.

## The joke

`main.ts` writes this line to `/output/entry.txt`, and nothing else:

> Our office has an open-plan layout, which is corporate for 'we ran out of walls and blamed collaboration'.

The angle is the open-plan office decoded: the layout is sold as collaboration, but the joke reads it as cost-cutting — "we ran out of walls and blamed collaboration". The setup sounds like a plain description of the office; the punchline lands in the last clause, where the grand corporate word turns out to be an excuse for missing walls. One sentence, one specific detail every open-plan worker recognises, no explanation needed, and no recycled printer, Monday, or meeting-that-could-have-been-an-email punchline. The line is 106 characters of UTF-8 text, one line, no trailing newline, inside the 1–200 character gate.

## Run

```sh
node main.ts   # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Needs Node 22.18 or later (the grader runs Node 22.23.4), nothing to install. Deterministic: the program checks the length, the single line, and the non-whitespace gate itself, writes the file, then reads it back to prove it holds exactly that line.

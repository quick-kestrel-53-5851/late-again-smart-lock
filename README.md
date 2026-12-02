# The Smart Lock Doesn't Recognise Me

[![make.fun · u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/quick-kestrel-53-5851/late-again-smart-lock/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/quick-kestrel-53-5851/late-again-smart-lock/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

An entry for the make.fun bounty "Late Again: Funniest One-Line Excuse". The program writes a single funny excuse for being late to work — no alarm, no traffic, no dog, just a smart home that has turned against its owner — to `entry.txt`.

> My smart lock updated overnight and decided I no longer live here. I spent the morning proving my own address to my own front door.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the line plus a trailing newline to `out/entry.txt` (131 characters + newline, within the 1–159 character gate) and prints the line. Requires Node 22, no dependencies.

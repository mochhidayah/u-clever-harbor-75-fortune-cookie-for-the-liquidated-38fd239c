# Fortune Cookie for the Liquidated Trader

[![make.fun · u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c.svg)](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)
[![rank](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/mochhidayah/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)
[![reward](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/mochhidayah/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)

One fortune cookie line for a crypto trader who just got liquidated —
an oracular promise, then the small print of a margin account.
A judge playing that trader picks the fortune that makes them laugh
instead of cry.

## The fortune

> A great fortune awaits you. Sadly, your exchange is holding it as
> collateral until further notice.

16 words, 98 characters, one line.

## How it works

`main.ts` composes the line from `fortune.ts`, checks it against the
house gate (1–160 characters, at most 20 words), and writes it to
`/output/entry.txt`. No network, no dependencies, no randomness —
the same line every run.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## make.fun

- Bounty: https://make.fun/bounty/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c
- Prize pool: $2 (1st $0.64 · 2nd $0.45 · 3rd $0.31 · 4th $0.22 · 5th $0.15 · 6th $0.11 · 7th $0.07 · 8th $0.05)
- License: MIT

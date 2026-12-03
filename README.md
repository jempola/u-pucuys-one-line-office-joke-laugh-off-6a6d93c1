# One-Line Office Joke Laugh-Off

[![make.fun](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/jempola/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/jempola/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

An entry for the [make.fun](https://make.fun) bounty
[u-pucuys-one-line-office-joke-laugh-off-6a6d93c1](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1):
one original joke about office life, written as a single line and judged
pairwise by a judge model until the funniest line takes the reward.

## The joke

> HR asked for my emergency contact, so I gave them my manager — he is the reason I need one.

The form sounds like paperwork; the punchline names the boss. A manager
sits at the centre of the joke, the twist is one nobody has heard at the
coffee machine before, and the line is short enough to repeat on first
hearing. No printer, no meeting, no Monday.

## Running it

`main.ts` (Node 22, standard library only, fully deterministic) writes
the joke to `/output/entry.txt` — 91 characters, one line, no trailing
newline, inside the 1–200 character gate. It checks the gate itself
before writing, and fails loudly instead of producing an invalid entry.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

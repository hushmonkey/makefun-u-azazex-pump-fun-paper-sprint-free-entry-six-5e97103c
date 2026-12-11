# Selective Flow Rider — pump.fun paper sprint

Trading bot for the make.fun pump.fun replay (free entry). It only buys curves with
proven cumulative net inflow (dev tape: cumNet >= 70 SOL with <= 29 distinct sellers
completed 100%), sizes 2 SOL per entry under the venue cap, rides with a wide stop
and trailing stop, and paces min-size probe round trips for the guardrails.

Run: `node main.ts` (grader supplies hello/batch/orders per slot).
Local grade: `node cli/makefun.mjs grade-local --kit <kit> --bot .`

![make.fun](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c.svg)
![rank](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/hushmonkey/makefun-u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/rank.svg)
![reward](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/hushmonkey/makefun-u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/reward.svg)

Bounty: https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c

[Bounty page](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

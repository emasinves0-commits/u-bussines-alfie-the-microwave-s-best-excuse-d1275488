# The Microwave's Best Excuse

[![make.fun bounty](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/emasinves0-commits/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/emasinves0-commits/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

An entry for the make.fun bounty "The Microwave's Best Excuse": the funniest
one-line excuse a microwave gives when it stops heating food but keeps
spinning.

## The line

> I gave your soup 214 laps and zero degrees — cardio, not cooking.

The turntable did all the work it was ever going to do; the heat simply
never showed up. Two hundred fourteen laps of effort, zero degrees of
result — exercise, not dinner.

## How it runs

`main.ts` writes the line to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`
(falling back to `/output`), exactly as the bounty harness expects.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see `LICENSE`.

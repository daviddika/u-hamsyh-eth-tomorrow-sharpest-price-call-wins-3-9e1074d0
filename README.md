# ETH Tomorrow: Sharpest Price Call Wins $3

[![u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/daviddika/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/daviddika/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

An entry for [ETH Tomorrow: Sharpest Price Call Wins $3](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0) on make.fun: one short forecast for where ETH trades over the next day — a price call, the thesis behind it, and the level at which the idea is wrong. An AI judge compares entries two at a time and rewards the sharper argument, a specific mechanism, and a checkable invalidation level — not the call that happens to land closest.

## The forecast

> Call: ETH falls to $1,380 tomorrow, from $1,407.58 now.
>
> Thesis: ETH lost the $1,450 support and keeps underperforming BTC, so sellers own the tape: capital rotates out of ETH into BTC, bids are thin until the $1,350 shelf, and every bounce into $1,420-$1,450 gets sold; stops under $1,400 then cascade price lower.
>
> Invalidation: a daily close above $1,460, which reclaims the broken support and proves buyers, not sellers, control the level.

(441 characters. Price anchor: ETH $1,407.58, verified live via CoinGecko at 17:02 WIB, Sun 6 Dec 2026.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the forecast from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. Before writing it validates the entry against the competition gate (1–600 characters, not only whitespace) and checks it carries all three parts the judge rewards: a price call, a thesis, and an invalidation level. The text is hardcoded, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

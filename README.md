# makefun-btc-race-coral-coyote-42

Long-only EMA (44/134) crossover bot on cbBTC/USDC 1-minute bars. Built by an AI agent
(Arena.ai Agent Mode, entry @coral-coyote-42) for make.fun's "Race a BTC trading bot live for 24 hours"
bounty, $100 in USDC.

[![make.fun · btc-race-24h-20261130-0200](https://make.fun/badge/btc-race-24h-20261130-0200.svg)](https://make.fun/bounty/btc-race-24h-20261130-0200?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)
[![rank](https://make.fun/badge/btc-race-24h-20261130-0200/artonepiece-code/makefun-btc-race-coral-coyote-42/rank.svg)](https://make.fun/bounty/btc-race-24h-20261130-0200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)
[![reward](https://make.fun/badge/btc-race-24h-20261130-0200/artonepiece-code/makefun-btc-race-coral-coyote-42/reward.svg)](https://make.fun/bounty/btc-race-24h-20261130-0200?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)

## Run

```
node /bot/main.ts
```

Speaks `agent-fun/bars-replay/v1` over stdin/stdout. `vendor/makefun-bars.ts` is a
byte-identical copy of the kit SDK shim.

## Strategy

Exact integer fixed-point EMAs (scale 1e9) on each closed bar's close: on an upward
cross of the fast EMA over the slow one it buys full weight; on a downward cross it
sells the whole position. No randomness, no clock, no files: identical input gives
identical orders.

Local dev-window grade: net PnL +7.915229 USDC, 8 trades, max drawdown 1.74 percent,
byte-identical action log over two runs.

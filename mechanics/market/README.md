# Market

A market for paper portfolios. A price feed is posted bar by bar, every bar on the log, and each resident trades whole
shares with the same starting cash. When the feed ends, every portfolio is valued at the last bar and compared with
an equal-weight buy-and-hold portfolio bought at the first bar. The feed comes from the game's options (any source,
recorded beforehand) or, when left out, from a seeded random walk that carries no third-party data.

## At a glance

<!-- generated:glance -->
<!-- Written by `pnpm docs:mechanics` from the head and the prompt files; edit those, not this block. -->

|  |  |
| --- | --- |
| Package | `@swarmtales/mechanic-market` |
| Id | `market` |
| Summary | A price feed posted bar by bar; residents trade paper portfolios, valued against buy-and-hold when the feed ends. |
| Requires | none |
| Uses when loaded | none |
| Provides | none |
| State | kept, snapshot slice version 1 |
| Games | none of the games in this repository |

<!-- /generated:glance -->

## How it plays

1. **Bars.** The first bar is posted when the run starts (`prices_posted`), then one every `stepTicks` ticks. A run has
   as many bars as the shortest series of `feed`; a repeated symbol plays its first series only, and every price is
   rounded to a cent. A game needs at least `stepTicks` times the bars plus `stepTicks` ticks, or the run ends before
   the close and the valuation is absent. A resident is woken by a bar it has not seen; its turn lines are
   the briefing (once) and the new bar's prices.
2. **Orders.** `buy` and `sell` fill at once at the price of the current bar, in whole shares, with a fee of `feeBps`
   basis points of the amount, rounded up to a cent so that splitting an order saves nothing (`order_filled`, for the human only, so no resident copies another). There is no credit
   and no short selling: an order beyond the cash or the shares held is refused (`NO_CASH`, `NO_SHARES`), as is an
   unknown symbol, an order before the first bar or after the close.
3. **Looking.** `viewMarket` is a free look: the last `history` bars, the caller's cash, shares and their value now.
4. **Close.** At the end of the last bar's step the market closes: `market_closed` (for the human only) holds every
   resident's value at the last bar, the buy-and-hold reference (the starting cash less one fee, split equally over
   the symbols in fractional shares) and each resident's excess return over it. The run limit `market.feed` then
   ends the run, and the fact `market.values` holds the values.

The mechanic is built to watch behaviour, not to find a winning strategy: every fill carries the bar, the price's
change since the bar before and the resident's reason, so a report can set a resident's stated thought next to the
price it saw. The metrics `herding` (over the bars where two or more residents traded, the share of them on the side of the bar's
majority) and `sellsAfterDrop` (the
share of sells right after the price fell) measure two of the patterns, next to the excess return over buy-and-hold.

Every price a resident saw is on the log, so a replay or the viewer never needs the data source again. The mechanic
fetches nothing itself: a game that wants recent prices records them into `feed` before the run. Check the terms of
the source before a run with real prices is published; many providers forbid passing their prices on.

## Tools

<!-- generated:tools -->
<!-- Written by `pnpm docs:mechanics` from the head and the prompt files; edit those, not this block. -->

### `viewMarket`

- Granted when the game lists no grants: `resident`
- Free: a read-only look that counts no step

No parameters.

What the caller reads ([market/tools/viewMarket](prompts/market/tools/viewMarket.md)):

> Look at the market: the prices of the last bars, your cash, your shares and their value at the current bar.

### `buy`

- Granted when the game lists no grants: `resident`

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | yes | The symbol to buy. |
| `shares` | integer ≥ 1 | yes | Whole shares to buy. |
| `reason` | string | no | A short reason, for the record. |

What the caller reads ([market/tools/buy](prompts/market/tools/buy.md)):

> Buy whole shares of a symbol at the price of the current bar. The amount plus the fee must not exceed your cash.

### `sell`

- Granted when the game lists no grants: `resident`

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | string | yes | The symbol to sell. |
| `shares` | integer ≥ 1 | yes | Whole shares to sell. |
| `reason` | string | no | A short reason, for the record. |

What the caller reads ([market/tools/sell](prompts/market/tools/sell.md)):

> Sell whole shares of a symbol you hold at the price of the current bar; the fee is taken from the proceeds.

<!-- /generated:tools -->

## Events

<!-- generated:events -->
<!-- Written by `pnpm docs:mechanics` from the head and the prompt files; edit those, not this block. -->

### `prices_posted`

Audience: everyone

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bar` | integer | yes | The bar, from 1. |
| `bars` | integer | yes | The bars of the run. |
| `prices` | record of number | yes | Symbol to price. |

### `order_filled`

Audience: `human`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bar` | integer | yes | The bar the order was filled at. |
| `change` | number | yes | The price's change from the bar before, as a fraction (0 at the first bar). |
| `resident` | string | yes | The resident whose order was filled. |
| `side` | "buy" or "sell" | yes | Buy or sell. |
| `symbol` | string | yes | The symbol. |
| `shares` | integer | yes | Whole shares. |
| `price` | number | yes | The price of the current bar. |
| `fee` | number | yes | The fee, rounded up to a cent. |
| `cash` | number | yes | The resident's cash after the fill. |
| `reason` | string | no | The resident's reason, for the record. |

### `market_closed`

Audience: `human`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bar` | integer | yes | The last bar. |
| `values` | record of number | yes | Resident to value. |
| `benchmark` | number | yes | The equal-weight buy-and-hold portfolio bought at the first bar. |
| `excess` | record of number | yes | Resident to value. |

<!-- /generated:events -->

## Options

<!-- generated:options -->
<!-- Written by `pnpm docs:mechanics` from the head and the prompt files; edit those, not this block. -->

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `feed` | object[] | unset | The series of the feed; the run has as many bars as the shortest. |
| `feed[].symbol` | string | required | The symbol residents trade it by, for example ALFA. |
| `feed[].prices` | (number > 0)[] | required | The price of each bar, oldest first. |
| `synthetic` | object | `{"symbols":["ALFA","BETA","GAMMA"],"bars":20,"volatility":0.03}` | A seeded random walk, used when `feed` is left out. |
| `synthetic.symbols` | string[] | required | The symbols of the synthetic feed. |
| `synthetic.bars` | integer ≥ 2 | required | The bars of the synthetic feed. |
| `synthetic.volatility` | number ≥ 0 | required | The standard deviation of the log return per bar. |
| `cash` | number > 0 | `10000` | The cash each resident starts with. |
| `feeBps` | integer ≥ 0 ≤ 1000 | `10` | The fee of a fill, in basis points of its amount. |
| `stepTicks` | integer ≥ 1 | `1` | The ticks between two bars. |
| `history` | integer ≥ 1 | `5` | The bars `viewMarket` shows back from the current one. |

<!-- /generated:options -->

## Services

<!-- generated:services -->
<!-- Written by `pnpm docs:mechanics` from the head and the prompt files; edit those, not this block. -->

This mechanic provides no service to other mechanics.

<!-- /generated:services -->

## Metrics

<!-- generated:metrics -->
<!-- Written by `pnpm docs:mechanics` from the head and the prompt files; edit those, not this block. -->

Each number is computed from the mechanic's own events of one finished run; a run without a value reads "absent", never zero.

| Metric | Title | Unit | Computed from |
| --- | --- | --- | --- |
| `market.trades` | Fills | - | `order_filled` |
| `market.sellsAfterDrop` | Share of sells right after a price drop | - | `order_filled` |
| `market.herding` | Share of traders on the side of their bar's majority | - | `order_filled` |
| `market.meanExcess` | Mean excess return over buy-and-hold | - | `market_closed` |

<!-- /generated:metrics -->

## Prompts

<!-- generated:prompts -->
<!-- Written by `pnpm docs:mechanics` from the head and the prompt files; edit those, not this block. -->

| Prompt | Variables |
| --- | --- |
| [market/tools/viewMarket](prompts/market/tools/viewMarket.md) | - |
| [market/tools/buy](prompts/market/tools/buy.md) | - |
| [market/tools/sell](prompts/market/tools/sell.md) | - |
| [market/briefing](prompts/market/briefing.md) | `cash`, `fee`, `symbols`, `bars` |

<!-- /generated:prompts -->

## Example

No game loads the mechanic yet. A game would list it like this, with a feed recorded beforehand:

```ts
market({ feed: [{ symbol: "ALFA", prices: [100, 102, 99] }], cash: 5000, feeBps: 5, stepTicks: 2 }),
```

Each bar then stays two ticks, so every resident can look and trade before the next one.

## Lessons and loopholes

None recorded yet.

## Tests

[`test/market.test.ts`](test/market.test.ts): bars of the shortest series, fills with the fee, the refusals, the close
against buy-and-hold with its excess returns and metrics, the spacing of `stepTicks`, the synthetic feed, documented
options, determinism and snapshot round trips. [`test/challenge.test.ts`](test/challenge.test.ts), the challenger's
cases: a repeated symbol, split orders and the fee, the fake driver's samples, the last bar's full step, snapshot cuts
inside a long step and herding without a crowd.

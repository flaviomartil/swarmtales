// SPDX-License-Identifier: LicenseRef-SUL-1.0
/**
 * The `market` mechanic: a price feed posted bar by bar, one bar every `stepTicks` ticks, and a paper portfolio per
 * resident. Every bar is written to the log as `prices_posted`, so a replay needs no data source. Residents buy and
 * sell whole shares at the price of the current bar, with a fee, without credit and without short selling. When the
 * feed is exhausted the market closes: every portfolio is valued at the last bar against an equal-weight
 * buy-and-hold portfolio bought at the first bar (`market_closed`, for the human only), and the run limit breaches.
 * Without a `feed` in its options the mechanic plays a seeded synthetic feed, so tests and samples carry no
 * third-party data.
 *
 * @packageDocumentation
 */
import { Type } from "typebox";
import { defineMechanic, reply } from "@swarmtales/sdk";
import { affordable, fill, heldSymbols, inputLines, marketText, problemWith, step } from "./flow.ts";
import { marketHead, type MarketView } from "./head.ts";
import { pricesAt, valueOf } from "./model.ts";

export { marketHead, type MarketCtx, type MarketView } from "./head.ts";
export { barsOf, buyAndHold, cleanFeed, Feed, MarketSlice, pricesAt, Series, syntheticFeed, valueOf, type MarketState } from "./model.ts";

/** The share of the turns in which the fake driver (`--fake`) places an order. */
const FAKE_RATE = 0.25;

/**
 * The market: a price feed per step and paper portfolios, valued against buy-and-hold when the feed ends.
 *
 * @example
 * ```ts
 * const prices = market({ feed: [{ symbol: "ALFA", prices: [100, 102, 99] }], cash: 5000, feeBps: 5 });
 * ```
 *
 * @public
 */
export const market = defineMechanic(marketHead, {
	tools: {
		viewMarket: { run: (_params, ctx) => reply(marketText(ctx, ctx.resident)) },
		buy: {
			sample: (ctx, random) => {
				if (ctx.resident === undefined || ctx.state.closed || random.next() >= FAKE_RATE) return undefined;
				const symbol = random.pick(ctx.state.feed).symbol;
				const most = Math.min(5, affordable(ctx, ctx.resident, symbol));
				return most === 0 ? undefined : { symbol, shares: random.int(1, most) };
			},
			check: (params, ctx) => problemWith(ctx, ctx.resident, "buy", params),
			run: (params, ctx) => fill(ctx, ctx.resident, "buy", params),
		},
		sell: {
			sample: (ctx, random) => {
				const held = ctx.resident === undefined || ctx.state.closed ? [] : heldSymbols(ctx, ctx.resident);
				return held.length === 0 || random.next() >= FAKE_RATE ? undefined : { symbol: random.pick(held), shares: 1 };
			},
			check: (params, ctx) => problemWith(ctx, ctx.resident, "sell", params),
			run: (params, ctx) => fill(ctx, ctx.resident, "sell", params),
		},
	},
	hooks: {
		runStarted: (ctx) => {
			step(ctx);
		},
		tickEnded: (ctx) => {
			if (ctx.tick >= ctx.state.due) step(ctx);
		},
		news: (resident, ctx) => !ctx.state.closed && ctx.state.bar > 0 && !ctx.state.told.includes(resident),
		turnInputs: (resident, ctx) => inputLines(ctx, resident),
	},
	limits: { feed: { summary: "Breaches once the feed is exhausted and the portfolios are valued.", breached: (view: MarketView) => (view.state.closed ? "the feed has ended" : undefined) } },
	facts: {
		values: {
			output: Type.Record(Type.String(), Type.Number(), { description: "Each resident's cash and shares valued at the current bar." }),
			compute: (view) => {
				const prices = pricesAt(view.state.feed, Math.max(1, view.state.bar));
				return Object.fromEntries(Object.keys(view.state.cash).map((id) => [id, valueOf(view.state.cash[id] ?? 0, view.state.holdings[id] ?? {}, prices)]));
			},
		},
	},
});

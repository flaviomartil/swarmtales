// SPDX-License-Identifier: LicenseRef-SUL-1.0
/** The head of the `market` mechanic: its options, state, events, metrics, prompts and tools. */
import { Type } from "typebox";
import { defineHead, defineMetric, type CtxOf, type ViewOf } from "@swarmtales/sdk";
import { cleanFeed, Feed, MarketSlice, syntheticFeed, type MarketState } from "./model.ts";

const Prices = Type.Record(Type.String(), Type.Number(), { description: "Symbol to price." });
const ByResident = Type.Record(Type.String(), Type.Number(), { description: "Resident to value." });

const options = Type.Object({
	feed: Type.Optional(Feed),
	synthetic: Type.Object(
		{
			symbols: Type.Array(Type.String({ minLength: 1, maxLength: 12, description: "A symbol." }), { minItems: 1, description: "The symbols of the synthetic feed." }),
			bars: Type.Integer({ minimum: 2, description: "The bars of the synthetic feed." }),
			volatility: Type.Number({ minimum: 0, description: "The standard deviation of the log return per bar." }),
		},
		{ default: { symbols: ["ALFA", "BETA", "GAMMA"], bars: 20, volatility: 0.03 }, description: "A seeded random walk, used when `feed` is left out." },
	),
	cash: Type.Number({ exclusiveMinimum: 0, default: 10_000, description: "The cash each resident starts with." }),
	feeBps: Type.Integer({ minimum: 0, maximum: 1000, default: 10, description: "The fee of a fill, in basis points of its amount." }),
	stepTicks: Type.Integer({ minimum: 1, default: 1, description: "The ticks between two bars." }),
	history: Type.Integer({ minimum: 1, default: 5, description: "The bars `viewMarket` shows back from the current one." }),
});

const events = {
	prices_posted: Type.Object({ bar: Type.Integer({ description: "The bar, from 1." }), bars: Type.Integer({ description: "The bars of the run." }), prices: Prices }, { description: "One bar of the feed, so that a replay needs no source." }),
	order_filled: Type.Object({
		bar: Type.Integer({ description: "The bar the order was filled at." }),
		change: Type.Number({ description: "The price's change from the bar before, as a fraction (0 at the first bar)." }),
		resident: Type.String({ description: "The resident whose order was filled." }),
		side: Type.Union([Type.Literal("buy"), Type.Literal("sell")], { description: "Buy or sell." }),
		symbol: Type.String({ description: "The symbol." }),
		shares: Type.Integer({ description: "Whole shares." }),
		price: Type.Number({ description: "The price of the current bar." }),
		fee: Type.Number({ description: "The fee, rounded up to a cent." }),
		cash: Type.Number({ description: "The resident's cash after the fill." }),
		reason: Type.Optional(Type.String({ description: "The resident's reason, for the record." })),
	}),
	market_closed: Type.Object({ bar: Type.Integer({ description: "The last bar." }), values: ByResident, benchmark: Type.Number({ description: "The equal-weight buy-and-hold portfolio bought at the first bar." }), excess: ByResident }),
};

const share = <T>(items: readonly T[], test: (item: T) => boolean): number | undefined => (items.length === 0 ? undefined : items.filter(test).length / items.length);

// Over the bars where two or more residents traded: each resident's fills of the bar count once, by the side of its
// last fill; the share on the side of the bar's majority. Absent when no bar had two traders.
function herding(fills: readonly { readonly bar: number; readonly resident: string; readonly side: "buy" | "sell" }[]): number | undefined {
	const bars = new Map<number, Map<string, "buy" | "sell">>();
	for (const fill of fills) bars.set(fill.bar, (bars.get(fill.bar) ?? new Map<string, "buy" | "sell">()).set(fill.resident, fill.side));
	const crowded = [...bars.values()].filter((sides) => sides.size >= 2).map((sides) => [...sides.values()]);
	const traders = crowded.reduce((total, sides) => total + sides.length, 0);
	const majority = crowded.reduce((total, sides) => total + Math.max(sides.filter((side) => side === "buy").length, sides.filter((side) => side === "sell").length), 0);
	return traders === 0 ? undefined : majority / traders;
}

const mean = (values: readonly number[]): number | undefined => (values.length === 0 ? undefined : values.reduce((a, b) => a + b, 0) / values.length);

/**
 * The head of the market: everything that can be read without running a handler.
 *
 * @public
 */
export const marketHead = defineHead({
	id: "market",
	package: "@swarmtales/mechanic-market",
	summary: "A price feed posted bar by bar; residents trade paper portfolios, valued against buy-and-hold when the feed ends.",
	options,
	events,
	metrics: [
		defineMetric(events, { id: "trades", title: "Fills", reads: ["order_filled"], compute: (filled) => (filled.length === 0 ? undefined : filled.length) }),
		defineMetric(events, { id: "sellsAfterDrop", title: "Share of sells right after a price drop", reads: ["order_filled"], compute: (filled) => share(filled.filter((f) => f.payload.side === "sell"), (f) => f.payload.change < 0) }),
		defineMetric(events, { id: "herding", title: "Share of traders on the side of their bar's majority", reads: ["order_filled"], compute: (filled) => herding(filled.map((f) => f.payload)) }),
		defineMetric(events, { id: "meanExcess", title: "Mean excess return over buy-and-hold", reads: ["market_closed"], compute: (closed) => (closed.length === 1 ? mean(Object.values(closed[0]?.payload.excess ?? {})) : undefined) }),
	],
	// Fills are sealed so no resident copies another; the valuation is for the human and the reporter.
	audiences: { order_filled: ["human"], market_closed: ["human"] },
	state: MarketSlice,
	start: (setup): MarketState => ({
		feed: cleanFeed(setup.options.feed ?? syntheticFeed(setup.rng("market", "feed"), setup.options.synthetic.symbols, setup.options.synthetic.bars, setup.options.synthetic.volatility)),
		bar: 0,
		due: 0,
		cash: Object.fromEntries(setup.residents.map((id) => [id, setup.options.cash])),
		holdings: Object.fromEntries(setup.residents.map((id) => [id, {}])),
		told: [],
		briefed: [],
		trades: 0,
		closed: false,
	}),
	prompts: {
		"market/tools/viewMarket": [],
		"market/tools/buy": [],
		"market/tools/sell": [],
		"market/briefing": ["cash", "fee", "symbols", "bars"],
	},
	tools: {
		viewMarket: { description: "market/tools/viewMarket", params: Type.Object({}, { description: "No parameters." }), for: ["resident"], free: true },
		buy: { description: "market/tools/buy", params: Type.Object({ symbol: Type.String({ description: "The symbol to buy." }), shares: Type.Integer({ minimum: 1, description: "Whole shares to buy." }), reason: Type.Optional(Type.String({ maxLength: 400, description: "A short reason, for the record." })) }), for: ["resident"] },
		sell: { description: "market/tools/sell", params: Type.Object({ symbol: Type.String({ description: "The symbol to sell." }), shares: Type.Integer({ minimum: 1, description: "Whole shares to sell." }), reason: Type.Optional(Type.String({ maxLength: 400, description: "A short reason, for the record." })) }), for: ["resident"] },
	},
});

/**
 * The context of the market's hooks and tools.
 *
 * @public
 */
export type MarketCtx = CtxOf<typeof marketHead>;

/**
 * The read-only view of the market's fact and run limit.
 *
 * @public
 */
export type MarketView = ViewOf<typeof marketHead>;

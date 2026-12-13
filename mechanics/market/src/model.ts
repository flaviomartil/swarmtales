// SPDX-License-Identifier: LicenseRef-SUL-1.0
/** The rules of the market as pure functions: the feed, the synthetic feed, a fill, the value of a portfolio and the buy-and-hold reference. */
import { Type, type Static } from "typebox";
import type { RandomSource } from "@swarmtales/contracts";

/**
 * One series of the feed: a symbol and its prices, one per bar, oldest first.
 *
 * @public
 */
export const Series = Type.Object(
	{
		symbol: Type.String({ minLength: 1, maxLength: 12, description: "The symbol residents trade it by, for example ALFA." }),
		prices: Type.Array(Type.Number({ exclusiveMinimum: 0, description: "A price." }), { minItems: 1, description: "The price of each bar, oldest first." }),
	},
	{ description: "One series of the feed." },
);

/**
 * A feed: one series per symbol. The run has as many bars as its shortest series.
 *
 * @public
 */
export const Feed = Type.Array(Series, { minItems: 1, description: "The series of the feed; the run has as many bars as the shortest." });

/**
 * A feed as a value: one series per symbol.
 *
 * @public
 */
export type Feed = Static<typeof Feed>;

/**
 * The state of the market and its snapshot slice.
 *
 * @public
 */
export const MarketSlice = Type.Object({
	feed: Feed,
	bar: Type.Integer({ description: "The bars posted so far; the current bar is the last of them, 0 before the first." }),
	due: Type.Integer({ description: "The tick at whose end the next bar is posted." }),
	cash: Type.Record(Type.String(), Type.Number(), { description: "Each resident's cash." }),
	holdings: Type.Record(Type.String(), Type.Record(Type.String(), Type.Integer()), { description: "Each resident's shares by symbol." }),
	told: Type.Array(Type.String(), { description: "The residents told of the current bar." }),
	briefed: Type.Array(Type.String(), { description: "The residents told the rules." }),
	trades: Type.Integer({ description: "The fills of the run." }),
	closed: Type.Boolean({ description: "True once the feed is exhausted and the portfolios are valued." }),
});

/**
 * The state of the market as a value.
 *
 * @public
 */
export type MarketState = Static<typeof MarketSlice>;

/**
 * Rounds to a cent.
 *
 * @param value - The amount.
 * @returns The amount rounded to two decimals.
 *
 * @public
 */
export const cents = (value: number): number => Math.round(value * 100) / 100;

/**
 * A seeded geometric random walk, for tests and samples that must carry no third-party data.
 *
 * @param random - The random source, for example `setup.rng("market")`.
 * @param symbols - The symbols of the feed.
 * @param bars - The bars of each series.
 * @param volatility - The standard deviation of the log return per bar.
 * @returns A feed that starts every series at 100.
 *
 * @example
 * ```ts
 * const feed = syntheticFeed(setup.rng("market"), ["ALFA", "BETA"], 20, 0.03);
 * ```
 *
 * @public
 */
export function syntheticFeed(random: RandomSource, symbols: readonly string[], bars: number, volatility: number): Feed {
	return symbols.map((symbol) => {
		const prices = [100];
		while (prices.length < bars) {
			// Box-Muller: a standard normal draw from two uniform ones.
			const normal = Math.sqrt(-2 * Math.log(1 - random.next())) * Math.cos(2 * Math.PI * random.next());
			prices.push(cents((prices[prices.length - 1] ?? 100) * Math.exp(volatility * normal)));
		}
		return { symbol, prices };
	});
}

/**
 * The feed a run plays: the first series of each symbol, every price rounded to a cent (at least 0.01), every series
 * cut to the length of the shortest.
 *
 * @param feed - The feed of the options or the synthetic one.
 * @returns The cleaned feed.
 *
 * @public
 */
export function cleanFeed(feed: Feed): Feed {
	const unique = feed.filter((series, index) => feed.findIndex((other) => other.symbol === series.symbol) === index);
	const bars = Math.min(...unique.map((series) => series.prices.length));
	return unique.map((series) => ({ symbol: series.symbol, prices: series.prices.slice(0, bars).map((price) => Math.max(0.01, cents(price))) }));
}

/**
 * The number of bars of a feed: the length of its shortest series.
 *
 * @param feed - The feed.
 * @returns The bars.
 *
 * @public
 */
export const barsOf = (feed: Feed): number => Math.min(...feed.map((series) => series.prices.length));

/**
 * The prices of one bar by symbol.
 *
 * @param feed - The feed.
 * @param bar - The bar, from 1.
 * @returns Symbol to price.
 *
 * @public
 */
export const pricesAt = (feed: Feed, bar: number): Record<string, number> => Object.fromEntries(feed.map((series) => [series.symbol, series.prices[bar - 1] ?? 0]));

/**
 * The value of cash and shares at the given prices.
 *
 * @param cash - The cash.
 * @param shares - Shares by symbol.
 * @param prices - Prices by symbol.
 * @returns The value, in cents.
 *
 * @public
 */
export const valueOf = (cash: number, shares: Readonly<Record<string, number>>, prices: Readonly<Record<string, number>>): number =>
	cents(Object.entries(shares).reduce((total, [symbol, count]) => total + count * (prices[symbol] ?? 0), cash));

/**
 * The value at the last bar of an equal-weight portfolio bought at the first bar, fractional shares, one fee paid.
 *
 * @param feed - The feed.
 * @param cash - The starting cash.
 * @param feeBps - The fee in basis points.
 * @returns The reference value, in cents.
 *
 * @public
 */
export function buyAndHold(feed: Feed, cash: number, feeBps: number): number {
	const last = barsOf(feed);
	const growth = feed.reduce((total, series) => total + (series.prices[last - 1] ?? 0) / (series.prices[0] ?? 1), 0) / feed.length;
	return cents(cash * (1 - feeBps / 10_000) * growth);
}

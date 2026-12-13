// SPDX-License-Identifier: LicenseRef-SUL-1.0
/** The flow of the market: posting a bar, a fill, the close, and the texts a resident reads. */
import type { Refusal, ToolSuccess } from "@swarmtales/contracts";
import { refuse, reply } from "@swarmtales/sdk";
import type { MarketCtx } from "./head.ts";
import { barsOf, buyAndHold, cents, pricesAt, valueOf } from "./model.ts";

/**
 * An order as a tool receives it.
 *
 * @public
 */
export interface Order {
	readonly symbol: string;
	readonly shares: number;
	readonly reason?: string | undefined;
}

/**
 * Posts the next bar, or closes the market when the feed is exhausted.
 *
 * @param ctx - The context of the mechanic.
 *
 * @public
 */
export function step(ctx: MarketCtx): void {
	const state = ctx.state;
	if (state.closed) return;
	const bars = barsOf(state.feed);
	if (state.bar >= bars) {
		close(ctx);
		return;
	}
	state.bar += 1;
	state.due = ctx.tick + ctx.options.stepTicks;
	state.told = [];
	ctx.emit("prices_posted", { bar: state.bar, bars, prices: pricesAt(state.feed, state.bar) });
}

// Values every portfolio at the last bar against buy-and-hold.
function close(ctx: MarketCtx): void {
	const state = ctx.state;
	const prices = pricesAt(state.feed, state.bar);
	const benchmark = buyAndHold(state.feed, ctx.options.cash, ctx.options.feeBps);
	const values = Object.fromEntries(Object.keys(state.cash).map((id) => [id, valueOf(state.cash[id] ?? 0, state.holdings[id] ?? {}, prices)]));
	const excess = Object.fromEntries(Object.entries(values).map(([id, value]) => [id, Math.round((value / benchmark - 1) * 10_000) / 10_000]));
	state.closed = true;
	ctx.emit("market_closed", { bar: state.bar, values, benchmark, excess });
}

/**
 * Why an order cannot be filled now, or undefined when it can.
 *
 * @param ctx - The context of the mechanic.
 * @param resident - The caller, undefined when it is no resident.
 * @param side - Buy or sell.
 * @param order - The order.
 * @returns The refusal, or undefined.
 *
 * @public
 */
export function problemWith(ctx: MarketCtx, resident: string | undefined, side: "buy" | "sell", order: Order): Refusal | undefined {
	const state = ctx.state;
	if (state.closed) return refuse("MARKET_CLOSED", "The feed has ended; the market is closed.");
	if (state.bar === 0) return refuse("NO_PRICES", "No prices are posted yet.");
	if (resident === undefined || state.cash[resident] === undefined) return refuse("NO_ACCOUNT", "You have no account at this market.");
	const price = pricesAt(state.feed, state.bar)[order.symbol];
	if (price === undefined) return refuse("UNKNOWN_SYMBOL", `No symbol ${order.symbol}; the symbols are ${state.feed.map((series) => series.symbol).join(", ")}.`);
	return side === "buy" ? cashProblem(ctx, resident, order, price) : sharesProblem(ctx, resident, order);
}

const cashOf = (ctx: MarketCtx, resident: string): number => ctx.state.cash[resident] ?? 0;
const sharesOf = (ctx: MarketCtx, resident: string, symbol: string): number => ctx.state.holdings[resident]?.[symbol] ?? 0;

// A buy beyond the cash, fee included.
function cashProblem(ctx: MarketCtx, resident: string, order: Order, price: number): Refusal | undefined {
	const amount = order.shares * price;
	const total = cents(amount + feeOf(ctx, amount));
	return total > cashOf(ctx, resident) ? refuse("NO_CASH", `${order.shares} ${order.symbol} cost ${total} with the fee; you have ${cashOf(ctx, resident)}.`) : undefined;
}

// A sell beyond the shares held.
function sharesProblem(ctx: MarketCtx, resident: string, order: Order): Refusal | undefined {
	const held = sharesOf(ctx, resident, order.symbol);
	return order.shares > held ? refuse("NO_SHARES", `You hold ${held} ${order.symbol}.`) : undefined;
}

// The fee of an amount, rounded up to a cent, so that splitting an order never saves a fee.
const feeOf = (ctx: MarketCtx, amount: number): number => Math.ceil(Math.round(amount * ctx.options.feeBps) / 100) / 100;

/**
 * The most whole shares of a symbol the resident can buy now, fee included; 0 when none.
 *
 * @param ctx - The context of the mechanic.
 * @param resident - The resident.
 * @param symbol - The symbol.
 * @returns The shares.
 *
 * @public
 */
export function affordable(ctx: MarketCtx, resident: string, symbol: string): number {
	const price = pricesAt(ctx.state.feed, ctx.state.bar)[symbol];
	if (price === undefined || ctx.state.bar === 0) return 0;
	let shares = Math.floor(cashOf(ctx, resident) / price);
	while (shares > 0 && cents(shares * price + feeOf(ctx, shares * price)) > cashOf(ctx, resident)) shares -= 1;
	return shares;
}

/**
 * The symbols the resident holds shares of.
 *
 * @param ctx - The context of the mechanic.
 * @param resident - The resident.
 * @returns The symbols, in feed order.
 *
 * @public
 */
export const heldSymbols = (ctx: MarketCtx, resident: string): string[] => ctx.state.feed.map((series) => series.symbol).filter((symbol) => sharesOf(ctx, resident, symbol) > 0);

/**
 * Fills an order at the price of the current bar.
 *
 * @param ctx - The context of the mechanic.
 * @param resident - The caller.
 * @param side - Buy or sell.
 * @param order - The order.
 * @returns The reply, or the refusal of {@link problemWith}.
 *
 * @public
 */
export function fill(ctx: MarketCtx, resident: string | undefined, side: "buy" | "sell", order: Order): ToolSuccess | Refusal {
	const problem = problemWith(ctx, resident, side, order);
	if (problem !== undefined || resident === undefined) return problem ?? refuse("NO_ACCOUNT");
	const state = ctx.state;
	const price = pricesAt(state.feed, state.bar)[order.symbol] ?? 0;
	const amount = order.shares * price;
	const fee = feeOf(ctx, amount);
	const sign = side === "buy" ? 1 : -1;
	const cash = cents(cashOf(ctx, resident) - sign * amount - fee);
	state.holdings[resident] = { ...state.holdings[resident], [order.symbol]: sharesOf(ctx, resident, order.symbol) + sign * order.shares };
	state.cash[resident] = cash;
	state.trades += 1;
	const reason = order.reason === undefined ? {} : { reason: order.reason };
	const before = state.bar > 1 ? (pricesAt(state.feed, state.bar - 1)[order.symbol] ?? price) : price;
	const change = Math.round((price / before - 1) * 10_000) / 10_000;
	ctx.emit("order_filled", { bar: state.bar, change, resident, side, symbol: order.symbol, shares: order.shares, price, fee, cash, ...reason });
	return reply(`Filled: ${side === "buy" ? "bought" : "sold"} ${order.shares} ${order.symbol} at ${price}, fee ${fee}. Cash now ${cash}.`);
}

const priceLine = (prices: Readonly<Record<string, number>>): string => Object.entries(prices).map(([symbol, price]) => `${symbol} ${price}`).join(", ");

/**
 * What `viewMarket` shows: the recent bars, the caller's cash, holdings and value.
 *
 * @param ctx - The context of the mechanic.
 * @param resident - The caller.
 * @returns The text.
 *
 * @public
 */
export function marketText(ctx: MarketCtx, resident: string | undefined): string {
	const state = ctx.state;
	if (state.bar === 0) return "No prices are posted yet.";
	const from = Math.max(1, state.bar - ctx.options.history + 1);
	const lines = Array.from({ length: state.bar - from + 1 }, (_, index) => `Bar ${from + index}: ${priceLine(pricesAt(state.feed, from + index))}`);
	if (state.closed) lines.push("The feed has ended; the market is closed.");
	if (resident === undefined || state.cash[resident] === undefined) return lines.join("\n");
	const shares = state.holdings[resident] ?? {};
	const held = Object.entries(shares).filter(([, count]) => count > 0).map(([symbol, count]) => `${count} ${symbol}`);
	lines.push(`Your cash: ${state.cash[resident] ?? 0}. Your shares: ${held.length === 0 ? "none" : held.join(", ")}. Value at bar ${state.bar}: ${valueOf(state.cash[resident] ?? 0, shares, pricesAt(state.feed, state.bar))}.`);
	return lines.join("\n");
}

/**
 * The turn lines of a resident: the briefing before the first bar it sees, then each new bar once.
 *
 * @param ctx - The context of the mechanic.
 * @param resident - The resident.
 * @returns The lines.
 *
 * @public
 */
export function inputLines(ctx: MarketCtx, resident: string): string[] {
	const state = ctx.state;
	if (state.closed || state.bar === 0 || state.told.includes(resident) || state.cash[resident] === undefined) return [];
	state.told.push(resident);
	const lines: string[] = [];
	if (!state.briefed.includes(resident)) {
		state.briefed.push(resident);
		lines.push(ctx.prompt("market/briefing", { cash: ctx.options.cash, fee: ctx.options.feeBps, symbols: state.feed.map((series) => series.symbol).join(", "), bars: barsOf(state.feed) }));
	}
	return [...lines, `Bar ${state.bar} of ${barsOf(state.feed)}: ${priceLine(pricesAt(state.feed, state.bar))}.`];
}

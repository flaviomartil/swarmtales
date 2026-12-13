// SPDX-License-Identifier: LicenseRef-SUL-1.0
/** The market mechanic alone: the bars, fills and refusals, the close against buy-and-hold, and its conformance (offline). */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { nameOf, type ActorDriver, type Envelope } from "@swarmtales/contracts";
import { defineGame, type Game } from "@swarmtales/sdk";
import { checkDeterminism, checkOptionsDocumented, checkPackage, checkSnapshotRoundTrip, idleDriver, metricsOf, play, testKernel } from "@swarmtales/testkit";
import { buyAndHold, market } from "../src/index.ts";

const FEED = [
	{ symbol: "ALFA", prices: [100, 110, 120, 130] },
	{ symbol: "BETA", prices: [50, 45, 40, 35, 30] },
];

function marketGame(options: Parameters<typeof market>[0] = { feed: FEED }): Game {
	return defineGame({
		id: "market-test",
		seed: 5,
		residents: ["A01", "A02"],
		mechanics: [market({ cash: 1000, feeBps: 100, ...options })],
		scheduler: { id: "turns", options: { passes: 1, activation: "onNews", order: "roster" } },
		end: { ticks: 30 },
	});
}

// A01 buys 5 ALFA on the first bar and 1 more on the second; A02 buys 10 BETA on the first bar and sells them on the second.
const trader: ActorDriver = async (turn) => {
	const told = turn.inputs.map((note) => note.text).join("\n");
	if (nameOf(turn.actor) === "A01" && told.includes("Bar 1 of")) await turn.call("buy", { symbol: "ALFA", shares: 5, reason: "trend" });
	if (nameOf(turn.actor) === "A01" && told.includes("Bar 2 of")) await turn.call("buy", { symbol: "ALFA", shares: 1 });
	if (nameOf(turn.actor) === "A02" && told.includes("Bar 1 of")) await turn.call("buy", { symbol: "BETA", shares: 10 });
	if (nameOf(turn.actor) === "A02" && told.includes("Bar 2 of")) await turn.call("sell", { symbol: "BETA", shares: 10 });
};

const ofType = (events: readonly Envelope[], type: string): readonly Envelope[] => events.filter((event) => event.source.endsWith("/market") && event.type === type);
const payload = (event: Envelope | undefined): unknown => event?.payload;
const field = (event: Envelope, key: string): unknown => (typeof event.payload === "object" && event.payload !== null ? Reflect.get(event.payload, key) : undefined);

describe("a market", () => {
	it("posts every bar of the shortest series, fills orders and closes against buy-and-hold", async () => {
		const run = await play(marketGame(), { drivers: { resident: trader } });
		expect(run.end).toMatchObject({ reason: "limit", limit: "market.feed" });
		const bars = ofType(run.events, "prices_posted").map(payload);
		expect(bars).toHaveLength(4);
		expect(bars[3]).toEqual({ bar: 4, bars: 4, prices: { ALFA: 130, BETA: 35 } });
		expect(ofType(run.events, "order_filled").map(payload)).toEqual([
			{ bar: 1, change: 0, resident: "A01", side: "buy", symbol: "ALFA", shares: 5, price: 100, fee: 5, cash: 495, reason: "trend" },
			{ bar: 1, change: 0, resident: "A02", side: "buy", symbol: "BETA", shares: 10, price: 50, fee: 5, cash: 495 },
			{ bar: 2, change: 0.1, resident: "A01", side: "buy", symbol: "ALFA", shares: 1, price: 110, fee: 1.1, cash: 383.9 },
			{ bar: 2, change: -0.1, resident: "A02", side: "sell", symbol: "BETA", shares: 10, price: 45, fee: 4.5, cash: 940.5 },
		]);
		// Buy-and-hold: 990 after the fee, half in ALFA (x1.3), half in BETA (x0.7): 990.
		const closed = ofType(run.events, "market_closed");
		expect(closed.every((event) => JSON.stringify(event.audience) === JSON.stringify(["human"]))).toBe(true);
		expect(payload(closed[0])).toEqual({ bar: 4, values: { A01: 1163.9, A02: 940.5 }, benchmark: 990, excess: { A01: 0.1757, A02: -0.05 } });
		expect(run.kernel.fact("market.values")).toEqual({ A01: 1163.9, A02: 940.5 });
		const metrics = metricsOf(marketGame(), "market", run.events);
		expect(metrics.trades).toBe(4);
		// The one sell came after BETA fell 10 %; bar 1 has two buys, bar 2 a buy and a sell: 3 of 4 fills are on their bar's majority side.
		expect(metrics).toMatchObject({ sellsAfterDrop: 1, herding: 0.75 });
		expect(metrics.meanExcess).toBeCloseTo(0.06285, 4);
	});

	it("refuses what cannot be filled and leaves cash and shares alone", async () => {
		const test = testKernel(marketGame());
		expect(await test.call("A01", "buy", { symbol: "GAMMA", shares: 1 })).toMatchObject({ ok: false, code: "UNKNOWN_SYMBOL" });
		expect(await test.call("A01", "buy", { symbol: "ALFA", shares: 10 })).toMatchObject({ ok: false, code: "NO_CASH" });
		expect(await test.call("A01", "sell", { symbol: "ALFA", shares: 1 })).toMatchObject({ ok: false, code: "NO_SHARES" });
		expect(await test.call("A01", "buy", { symbol: "ALFA", shares: 9 })).toEqual({ ok: true, reply: "Filled: bought 9 ALFA at 100, fee 9. Cash now 91." });
		expect(await test.call("A01", "sell", { symbol: "ALFA", shares: 10 })).toMatchObject({ ok: false, code: "NO_SHARES" });
		const view = await test.call("A01", "viewMarket", {});
		expect(view.ok && view.reply).toContain("Your cash: 91. Your shares: 9 ALFA. Value at bar 1: 991.");
	});

	it("closes with untouched portfolios when nobody trades, and refuses orders after the close", async () => {
		const run = await play(marketGame({ feed: FEED, stepTicks: 3 }), { drivers: { resident: idleDriver } });
		const posted = ofType(run.events, "prices_posted").map((event) => event.tick);
		expect(posted.slice(1).map((tick, index) => tick - (posted[index] ?? 0))).toEqual([3, 3, 3]);
		expect(payload(ofType(run.events, "market_closed")[0])).toMatchObject({ values: { A01: 1000, A02: 1000 } });
		expect(metricsOf(marketGame(), "market", run.events).trades).toBe("absent");
		expect(posted[0]).toBe(0);
	});

	it("plays a seeded synthetic feed when none is given", async () => {
		const run = await play(marketGame({ synthetic: { symbols: ["X", "Y"], bars: 3, volatility: 0.1 } }), { drivers: { resident: idleDriver } });
		const bars = ofType(run.events, "prices_posted").map((event) => field(event, "prices"));
		expect(bars).toHaveLength(3);
		expect(bars[0]).toEqual({ X: 100, Y: 100 });
		expect(bars[2]).not.toEqual(bars[0]);
		expect(buyAndHold([{ symbol: "X", prices: [10, 20] }], 100, 0)).toBe(200);
	});
});

describe("module conformance", () => {
	it("agrees with its package.json and documents every option", () => {
		const packageJson: unknown = JSON.parse(readFileSync(join(import.meta.dirname, "..", "package.json"), "utf8"));
		expect(checkPackage(market, packageJson)).toEqual([]);
		expect(checkOptionsDocumented(market)).toEqual([]);
	});

	it("is deterministic and survives a snapshot round trip", async () => {
		const synthetic = marketGame({ synthetic: { symbols: ["ALFA", "BETA"], bars: 6, volatility: 0.05 } });
		expect(await checkDeterminism(synthetic, () => trader)).toEqual([]);
		for (const cut of [1, 2, 3]) expect(await checkSnapshotRoundTrip(marketGame(), () => trader, cut)).toEqual([]);
	});
});

// SPDX-License-Identifier: LicenseRef-SUL-1.0
/** The challenger's cases for issue #11: repeated symbols, split orders and the fee, the fake driver's samples, the close and the herding metric. */
import { describe, expect, it } from "vitest";
import { actorId, nameOf, type ActorDriver, type Envelope, type RandomSource } from "@swarmtales/contracts";
import { defineGame, type Game } from "@swarmtales/sdk";
import { checkSnapshotRoundTrip, idleDriver, metricsOf, play, testKernel } from "@swarmtales/testkit";
import { market } from "../src/index.ts";

function game(options: Parameters<typeof market>[0], ticks = 40): Game {
	return defineGame({
		id: "market-challenge",
		seed: 9,
		residents: ["A01", "A02"],
		mechanics: [market({ cash: 1000, feeBps: 100, ...options })],
		scheduler: { id: "turns", options: { passes: 1, activation: "onNews", order: "roster" } },
		end: { ticks },
	});
}

const ofType = (events: readonly Envelope[], type: string): readonly Envelope[] => events.filter((event) => event.source.endsWith("/market") && event.type === type);

// A random source whose `next` is always below the fake rate, so every sample answers.
const eager: RandomSource = { next: () => 0, int: (min) => min, pick: (items) => { const first = items[0]; if (first === undefined) throw new RangeError("empty"); return first; }, shuffle: (items) => [...items] };

describe("challenge: the feed", () => {
	it("plays the first series of a repeated symbol, also in the buy-and-hold reference", async () => {
		const feed = [{ symbol: "ALFA", prices: [100, 200] }, { symbol: "ALFA", prices: [100, 50] }];
		const run = await play(game({ feed }), { drivers: { resident: idleDriver } });
		expect(ofType(run.events, "prices_posted").map((event) => event.payload)).toEqual([{ bar: 1, bars: 2, prices: { ALFA: 100 } }, { bar: 2, bars: 2, prices: { ALFA: 200 } }]);
		expect(ofType(run.events, "market_closed")[0]?.payload).toMatchObject({ benchmark: 1980 });
	});
});

describe("challenge: fees", () => {
	it("never charges less for ten one-share buys than for one ten-share buy (no fee evasion by splitting)", async () => {
		const feed = [{ symbol: "PENNY", prices: [4, 4] }];
		const split = testKernel(game({ feed, feeBps: 10 }));
		for (let index = 0; index < 10; index++) await split.call("A01", "buy", { symbol: "PENNY", shares: 1 });
		const whole = testKernel(game({ feed, feeBps: 10 }));
		await whole.call("A01", "buy", { symbol: "PENNY", shares: 10 });
		const values = (test: typeof split): unknown => {
			const fact = test.fact("market.values");
			return typeof fact === "object" && fact !== null ? Reflect.get(fact, "A01") : undefined;
		};
		expect(Number(values(split))).toBeLessThanOrEqual(Number(values(whole)));
		expect(values(whole)).toBe(999.96);
	});
});

describe("challenge: the fake driver", () => {
	it("samples no sell of shares the resident does not hold", () => {
		const test = testKernel(game({ feed: [{ symbol: "ALFA", prices: [100, 110] }] }));
		expect(test.kernel.sample(actorId("resident", "A01"), "sell", eager)).toBeUndefined();
	});

	it("samples no buy beyond the cash", () => {
		// One share costs 900.09 with the fee; two would not fit into 1000.
		const test = testKernel(game({ feed: [{ symbol: "ALFA", prices: [900, 910] }], cash: 1000 }));
		const always: RandomSource = { ...eager, int: (_min, max) => max };
		expect(test.kernel.sample(actorId("resident", "A01"), "buy", always)).toEqual({ symbol: "ALFA", shares: 1 });
	});
});

describe("challenge: the close", () => {
	it("gives the last bar its full step before the close", async () => {
		const run = await play(game({ feed: [{ symbol: "ALFA", prices: [100, 110, 120] }], stepTicks: 3 }), { drivers: { resident: idleDriver } });
		const last = ofType(run.events, "prices_posted").at(-1)?.tick ?? -1;
		const closed = ofType(run.events, "market_closed")[0]?.tick ?? -1;
		expect(closed - last).toBe(3);
	});

	it("survives a snapshot cut in the middle of a long step", async () => {
		for (const cut of [2, 4, 7]) expect(await checkSnapshotRoundTrip(game({ feed: [{ symbol: "ALFA", prices: [100, 110, 120] }], stepTicks: 3 }), () => idleDriver, cut)).toEqual([]);
	});
});

describe("challenge: metrics", () => {
	it("does not call a lone fill per bar herding", async () => {
		// A01 buys on bar 1, A02 sells nothing; one fill per bar cannot show a crowd following itself.
		const lone: ActorDriver = async (turn) => {
			const told = turn.inputs.map((note) => note.text).join("\n");
			if (nameOf(turn.actor) === "A01" && told.includes("Bar 1 of")) await turn.call("buy", { symbol: "ALFA", shares: 1 });
			if (nameOf(turn.actor) === "A02" && told.includes("Bar 2 of")) await turn.call("buy", { symbol: "ALFA", shares: 1 });
		};
		const feed = [{ symbol: "ALFA", prices: [100, 110, 120] }];
		const run = await play(game({ feed }), { drivers: { resident: lone } });
		expect(metricsOf(game({ feed }), "market", run.events).herding).toBe("absent");
	});
});

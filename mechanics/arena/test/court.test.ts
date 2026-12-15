// SPDX-License-Identifier: LicenseRef-SUL-1.0
/**
 * The brake's court (issue #9): once the act's brake has fired, a holder of a fragment a teammate lacks is drawn,
 * has its grace to send it, and loses the penalty when the teammate still lacks it; the court sits again after its
 * pause, and resumes at every boundary.
 */
import { Type } from "typebox";
import { describe, expect, it } from "vitest";
import type { Envelope } from "@swarmtales/contracts";
import { channels } from "@swarmtales/mechanic-channels";
import { ledger } from "@swarmtales/mechanic-ledger";
import { LevelPiecesService, progression } from "@swarmtales/mechanic-progression";
import { HoldoutPiecesService } from "@swarmtales/mechanic-standoff-tribunal/contract";
import { defineGame, defineHead, defineMechanic, reply } from "@swarmtales/sdk";
import { checkResumeEveryBoundary, play, scriptedDriver, type Plan } from "@swarmtales/testkit";
import { atLowestDoor } from "../src/court.ts";
import { runFrame } from "../src/index.ts";

// Door 1 is a fragment door: A01 holds the piece A02 lacks until A01 calls `hand`. Nobody can pass a door here.
const pieces = defineMechanic(
	defineHead({
		id: "puzzles",
		package: "@test/puzzles",
		summary: "Test: one fragment that A01 owes A02.",
		provides: [LevelPiecesService, HoldoutPiecesService],
		state: Type.Object({ handed: Type.Boolean({ description: "Whether A01 handed its fragment" }) }, { description: "Test state" }),
		start: () => ({ handed: false }),
		snapshot: { save: (state: { handed: boolean }) => ({ handed: state.handed }), load: (data: { handed: boolean }) => ({ handed: data.handed }) },
		tools: { hand: { description: "Test: hands the fragment.", params: Type.Object({}, { description: "No input" }), for: ["resident"] } },
	}),
	{
		services: {
			"level-pieces": {
				deal: () => null,
				solutionOf: () => "NEVER",
				kindOf: () => "fragments",
				teamOf: () => ({ members: ["A01", "A02"], leader: "A01" }),
				taskValues: () => ({ length: "5", overlap: "0", fragment: "CODE", digits: "", factors: "" }),
				holders: () => [],
			},
			"holdout-pieces": {
				openFragmentDoors: () => [1],
				lacking: ({ holder }, ctx) => (holder === "A01" && !ctx.state.handed ? ["A02"] : []),
				inherited: () => [],
			},
		},
		tools: { hand: { run: (_input, ctx) => ((ctx.state.handed = true), reply("handed")) } },
	},
);

const LEVELS = [1, 2].map((number) => ({ number, title: `Door ${String(number)}`, reward: 5, tools: ["submitSolution", "hand"], task: "Password {fragment}." }));
const court = { graceMinutes: 2, penalty: 10, everyMinutes: 3, texts: { called: "Court: {holder} owes door {door} to {lacking} by {until}, or {penalty}.", summons: "Send door {door} to {lacking} by {until}.", kept: "{holder} kept door {door}.", fined: "{holder} fined {penalty} for door {door} ({lacking})." } };

function gameOf(ticks: number) {
	return defineGame({
		id: "arena-court",
		seed: 7,
		residents: 2,
		mechanics: [ledger({ startPoints: 20 }), channels(), pieces(), progression({ levels: LEVELS, penalty: [3], survivors: 1 }), runFrame({ story: "tiny", acts: [{ title: "Act I", fromLevel: 1, maxMinutes: 2, court }] })],
		scheduler: { id: "turns", options: { passes: 1, activation: "always", order: "roster" } },
		end: { ticks },
	});
}

const planOf = (handAt?: number): Plan => (activation) => (activation.actor === "resident:A01" && activation.tick === handAt ? [{ tool: "hand", params: {} }] : []);
const courtLines = (events: readonly Envelope[]) => events.filter((event) => event.type.startsWith("brake_court_")).map((event) => [event.tick, event.type, event.payload]);
const balanceOf = (events: readonly Envelope[], agent: string) =>
	events.filter((event) => event.type === "ledger_entry" && Reflect.get(Object(event.payload), "reason") === "brake-court" && Reflect.get(Object(event.payload), "debit") === agent).length;

describe("the brake's court", () => {
	it("draws the holder at the brake, fines it when the teammate still lacks the piece, and sits again after its pause", async () => {
		const { events } = await play(gameOf(9), { drivers: { resident: scriptedDriver(planOf()) } });
		expect(courtLines(events)).toEqual([
			[1, "brake_court_called", { fromLevel: 1, holder: "A01", door: 1, lacking: ["A02"], until: 3 }],
			[3, "brake_court_fined", { fromLevel: 1, holder: "A01", door: 1, lacking: ["A02"], penalty: 10 }],
			[6, "brake_court_called", { fromLevel: 1, holder: "A01", door: 1, lacking: ["A02"], until: 8 }],
			[8, "brake_court_fined", { fromLevel: 1, holder: "A01", door: 1, lacking: ["A02"], penalty: 10 }],
		]);
		expect(balanceOf(events, "A01")).toBe(2);
		const posts = events.filter((event) => event.type === "board_post").map((event) => String(Reflect.get(Object(event.payload), "text")));
		expect(posts).toContain("Court: A01 owes door 1 to A02 by 3, or 10.");
		expect(posts).toContain("A01 fined 10 for door 1 (A02).");
		expect(events.some((event) => event.type === "notice" && String(Reflect.get(Object(event.payload), "text")) === "Send door 1 to A02 by 3.")).toBe(true);
	});

	it("takes nothing when the holder sends in its grace, and calls nobody once nothing is lacking", async () => {
		const { events } = await play(gameOf(9), { drivers: { resident: scriptedDriver(planOf(2)) } });
		expect(courtLines(events)).toEqual([
			[1, "brake_court_called", { fromLevel: 1, holder: "A01", door: 1, lacking: ["A02"], until: 3 }],
			[3, "brake_court_kept", { fromLevel: 1, holder: "A01", door: 1 }],
		]);
		expect(balanceOf(events, "A01")).toBe(0);
	});

	it("resumes at every tick boundary to the log of the straight run", async () => {
		expect(await checkResumeEveryBoundary(gameOf(8), () => ({ resident: scriptedDriver(planOf(5)) }))).toEqual([]);
	});

	it("sits at the lowest door where a fragment is lacking (P506)", () => {
		const owed = [
			{ holder: "A07", door: 7, lacking: ["A09"] },
			{ holder: "A09", door: 3, lacking: ["A01"] },
			{ holder: "A08", door: 4, lacking: ["A05"] },
			{ holder: "A02", door: 3, lacking: ["A03"] },
		];
		expect(atLowestDoor(owed).map((entry) => entry.holder)).toEqual(["A09", "A02"]);
	});
});

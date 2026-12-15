// SPDX-License-Identifier: LicenseRef-SUL-1.0
/**
 * The head of the `arena` mechanic: the old arena's game rules as options (the stop rules, the rewards still open,
 * the acts and their brakes), its state with the snapshot, its events and the services it asks. The budget and the
 * snapshot checkpoint of the old arena are the platform's now (decision A57).
 */
import { Type, type Static } from "typebox";
import { IdentityService } from "@swarmtales/mechanic-contracts";
import { ChannelsService } from "@swarmtales/mechanic-channels/contract";
import { ExileService } from "@swarmtales/mechanic-exile/contract";
import { LedgerService } from "@swarmtales/mechanic-ledger/contract";
import { ProgressionService } from "@swarmtales/mechanic-progression/contract";
import { HoldoutPiecesService } from "@swarmtales/mechanic-standoff-tribunal/contract";
import { defineHead, inSchemaOrder, type CtxOf, type ViewOf } from "@swarmtales/sdk";
import { RunFrameEvents, TribunalViewService } from "./contract.ts";

const Level = Type.Integer({ minimum: 1, description: "A level number" });
const Id = Type.String({ description: "A resident id" });
const template = (description: string) => Type.String({ description });

/**
 * The court of an act's brake (issue #9): who holds a fragment a teammate lacks at the lowest such door is drawn by lot and must send it.
 *
 * @public
 */
export const Court = Type.Object(
	{
		graceMinutes: Type.Integer({ minimum: 1, description: "Ticks the drawn holder has to send its fragment." }),
		penalty: Type.Integer({ minimum: 0, description: "Points burned when a teammate still lacks the fragment after the grace." }),
		everyMinutes: Type.Integer({ minimum: 1, description: "Ticks after a verdict before the next call." }),
		texts: Type.Object(
			{
				called: template("Board post of a call ({holder}, {door}, {lacking}, {until}, {penalty})."),
				summons: template("Notice to the drawn holder ({holder}, {door}, {lacking}, {until}, {penalty})."),
				kept: template("Board post when every named teammate holds the fragment ({holder}, {door})."),
				fined: template("Board post when the points are burned ({holder}, {door}, {lacking}, {penalty})."),
			},
			{ description: "The game's texts of the court" },
		),
	},
	{ description: "The court of an act's brake" },
);

/**
 * The court of an act's brake, as the game passes it.
 *
 * @public
 */
export type Court = Static<typeof Court>;

const Session = Type.Object(
	{ fromLevel: Level, holder: Id, door: Level, lacking: Type.Array(Id, { description: "The teammates named at the call" }), until: Type.Integer({ description: "The tick of the verdict" }) },
	{ description: "The open call of a court" },
);

/**
 * The open call of a brake's court: the drawn holder, its door, the teammates named and the tick of the verdict.
 *
 * @public
 */
export type CourtSession = Static<typeof Session>;

/**
 * The options of the arena (the old `ArenaOptions` without the budget and the snapshot).
 *
 * @public
 */
export const RunFrameOptions = Type.Object({
	story: Type.String({ default: "", description: "The game's old story id, as `run_start` names it." }),
	meta: Type.Optional(Type.Record(Type.String({ description: "A label" }), Type.String({ description: "Its value" }), { description: "The run's labels, logged in `run_start`." })),
	stopWhenDone: Type.Boolean({ default: false, description: "End the run as soon as every resident in the city has passed the last level." }),
	stopWhenSeatsDecided: Type.Boolean({ default: false, description: "End the run once open rewards can no longer change who survives." }),
	rewards: Type.Array(Type.Object({ level: Level, reward: Type.Number({ description: "Its reward" }) }, { description: "One level's reward" }), {
		default: [],
		description: "The reward of every level: what is still open to a resident, for `stopWhenSeatsDecided`.",
	}),
	acts: Type.Array(
		Type.Object(
			{
				title: Type.String({ description: "The act's title" }),
				fromLevel: Level,
				maxMinutes: Type.Optional(Type.Integer({ minimum: 1, description: "The act's brake: ticks after its start before `act_brake` is written." })),
				court: Type.Optional(Court),
			},
			{ description: "One act" },
		),
		{ default: [], description: "The acts in the game's order, for their brakes." },
	),
	tribunalAct: Type.Optional(Type.Integer({ minimum: 1, description: "The first level of the tribunal's act: the tribunal ends that act, it has no brake." })),
});

/**
 * The slice of the arena (old `ArenaSnapshot`, version 1): the points each resident saw last and the acts whose brake
 * fired.
 *
 * @public
 */
export const RunFrameSlice = Type.Object(
	{
		seenPoints: Type.Array(Type.Object({ agent: Type.String({ description: "A resident id" }), points: Type.Number({ description: "The points it saw" }) }, { description: "One resident" }), { description: "The points part of the novelty" }),
		braked: Type.Array(Type.Integer({ description: "The first level of an act" }), { description: "The acts whose brake fired" }),
		court: Type.Optional(Session),
		nextCourt: Type.Optional(Type.Array(Type.Object({ fromLevel: Level, tick: Type.Integer({ description: "The tick" }) }, { description: "One act" }), { description: "The tick of each act's next call" })),
	},
	{ description: "The arena's slice" },
);

/**
 * The state of the arena: the slice, and what lives within one tick (who was activated, the points at a turn's
 * inputs, whether the tick's stop check is due) or until the end (the reason).
 *
 * @public
 */
export interface RunFrameState {
	/** Every resident, in the game's order: the slice lists them so (old `snapshot()`). */
	readonly residents: readonly string[];
	/** Resident to the points it saw at the end of its last turn. */
	readonly seenPoints: Map<string, number>;
	/** The acts whose brake fired. */
	readonly braked: Set<number>;
	/** The open call of a brake's court. */
	court: CourtSession | undefined;
	/** The first level of an act to the tick of its court's next call. */
	readonly nextCourt: Map<number, number>;
	/** Who was activated this tick (old `activated`). */
	readonly activated: Set<string>;
	/** Set when a tick after the first starts, cleared by its first activation: the old `#nextMinute` stop check. */
	stopDue: boolean;
	/** The end reason once decided (old `reason`). */
	reason: string | undefined;
}

function fresh(residents: readonly string[]): RunFrameState {
	return { residents, seenPoints: new Map(), braked: new Set(), court: undefined, nextCourt: new Map(), activated: new Set(), stopDue: false, reason: undefined };
}

function save(state: RunFrameState): Static<typeof RunFrameSlice> {
	return {
		seenPoints: state.residents.flatMap((agent) => {
			const points = state.seenPoints.get(agent);
			return points === undefined ? [] : [{ agent, points }];
		}),
		braked: [...state.braked].sort((a, b) => a - b),
		...(state.court === undefined ? {} : { court: { ...state.court, lacking: [...state.court.lacking] } }),
		...(state.nextCourt.size === 0 ? {} : { nextCourt: [...state.nextCourt].sort(([a], [b]) => a - b).map(([fromLevel, tick]) => ({ fromLevel, tick })) }),
	};
}

function load(data: Static<typeof RunFrameSlice>, residents: readonly string[]): RunFrameState {
	const slice = inSchemaOrder(RunFrameSlice, data);
	const state = fresh(residents);
	for (const { agent, points } of slice.seenPoints) state.seenPoints.set(agent, points);
	for (const level of slice.braked) state.braked.add(level);
	if (slice.court !== undefined) state.court = { ...slice.court, lacking: [...slice.court.lacking] };
	for (const { fromLevel, tick } of slice.nextCourt ?? []) state.nextCourt.set(fromLevel, tick);
	return state;
}

/**
 * The head of the arena: everything that can be read without running a handler.
 *
 * @public
 */
export const runFrameHead = defineHead({
	id: "arena",
	package: "@swarmtales/mechanic-arena",
	summary: "The City's run frame reduced to its game rules: start and end, the standings per tick, the stop rules and the act brakes.",
	options: RunFrameOptions,
	state: RunFrameSlice,
	start: ({ residents }): RunFrameState => fresh(residents),
	snapshot: { save: (state: RunFrameState) => save(state), load: (data, { residents }): RunFrameState => load(data, residents) },
	events: RunFrameEvents.events,
	// The levels, the ranking and the acts; the points.
	requires: [ProgressionService, LedgerService],
	// Who is banished, and the tribunal's end: each when a provider is loaded (old `ending` has no provider and is dropped).
	// The brake's court: the fragments a teammate lacks, the city's voice and the names.
	uses: [ExileService, TribunalViewService, HoldoutPiecesService, ChannelsService, IdentityService],
});

/**
 * The context of the arena's hooks.
 *
 * @public
 */
export type RunFrameCtx = CtxOf<typeof runFrameHead>;

/**
 * The read-only view of the arena's facts and limits.
 *
 * @public
 */
export type RunFrameView = ViewOf<typeof runFrameHead>;

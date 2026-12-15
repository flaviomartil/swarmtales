// SPDX-License-Identifier: LicenseRef-SUL-1.0
/**
 * The brake's court (issue #9): once an act with a `court` has run its `maxMinutes`, the city draws by lot one
 * resident that holds a fragment a teammate still lacks, at the lowest open door where one is lacking (P506), gives it `graceMinutes` to send it, and
 * burns `penalty` points when one of those teammates still lacks it then. It calls again `everyMinutes` after each
 * verdict for as long as the act is the latest one and someone lacks a fragment. Only a holder that has reached the
 * door is drawn: a fragment of a door it has not reached is not shown to it yet.
 */
import { IdentityService } from "@swarmtales/mechanic-contracts";
import { ChannelsService } from "@swarmtales/mechanic-channels/contract";
import { LedgerService } from "@swarmtales/mechanic-ledger/contract";
import { ProgressionService } from "@swarmtales/mechanic-progression/contract";
import { HoldoutPiecesService } from "@swarmtales/mechanic-standoff-tribunal/contract";
import type { Court, CourtSession, RunFrameCtx } from "./head.ts";
import { alive } from "./stop.ts";

/** The author of the court's posts and notices. */
const CITY = "CITY";

/** A holder that owes its fragment of a door to teammates that lack it. */
export interface Owed {
	readonly holder: string;
	readonly door: number;
	readonly lacking: readonly string[];
}

function label(ctx: RunFrameCtx, resident: string): string {
	const name = ctx.tryCall(IdentityService, "nameOf", { resident }) ?? null;
	return name === null ? resident : `${name} (${resident})`;
}

function fill(template: string, values: Readonly<Record<string, string | number>>): string {
	return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}

function lackingNow(ctx: RunFrameCtx, door: number, holder: string): readonly string[] {
	return ctx.tryCall(HoldoutPiecesService, "lacking", { level: door, holder }) ?? [];
}

// Every holder at an open fragment door with teammates that lack its fragment, the lowest door of each holder first.
function owedNow(ctx: RunFrameCtx): readonly Owed[] {
	const doors = ctx.tryCall(HoldoutPiecesService, "openFragmentDoors", {}) ?? [];
	return alive(ctx).flatMap((holder) => {
		const level = ctx.call(ProgressionService, "levelOf", { resident: holder });
		const door = doors.find((open) => open <= level && lackingNow(ctx, open, holder).length > 0);
		return door === undefined ? [] : [{ holder, door, lacking: lackingNow(ctx, door, holder) }];
	});
}

/**
 * The owed fragments at the lowest door among them (P506, the owner's go of 2026-12-15): a stuck resident before a
 * low door holds up every team after it, so the court sits there first.
 *
 * @param owed - Every holder with teammates that lack its fragment.
 * @returns Those of the lowest door, in their order.
 */
export function atLowestDoor(owed: readonly Owed[]): readonly Owed[] {
	const lowest = Math.min(...owed.map((entry) => entry.door));
	return owed.filter((entry) => entry.door === lowest);
}

// Whether the act is still the latest one that began.
function actRuns(ctx: RunFrameCtx, fromLevel: number): boolean {
	return ctx.call(ProgressionService, "currentAct", {}) === fromLevel;
}

function call(ctx: RunFrameCtx, fromLevel: number, court: Court): void {
	const owed = owedNow(ctx);
	if (owed.length === 0) return;
	const drawn = ctx.rng("brake-court", ctx.tick).pick(atLowestDoor(owed));
	const until = ctx.tick + court.graceMinutes;
	const values = { holder: label(ctx, drawn.holder), door: drawn.door, lacking: drawn.lacking.map((agent) => label(ctx, agent)).join(", "), until, penalty: court.penalty };
	ctx.tryCall(ChannelsService, "post", { author: CITY, text: fill(court.texts.called, values) });
	ctx.tryCall(ChannelsService, "notify", { to: drawn.holder, author: CITY, text: fill(court.texts.summons, values) });
	ctx.emit("brake_court_called", { fromLevel, holder: drawn.holder, door: drawn.door, lacking: [...drawn.lacking], until });
	ctx.state.court = { fromLevel, holder: drawn.holder, door: drawn.door, lacking: [...drawn.lacking], until };
}

function judge(ctx: RunFrameCtx, session: CourtSession, court: Court): void {
	const still = lackingNow(ctx, session.door, session.holder).filter((agent) => session.lacking.includes(agent));
	const values = { holder: label(ctx, session.holder), door: session.door, lacking: still.map((agent) => label(ctx, agent)).join(", "), penalty: court.penalty };
	if (still.length === 0) {
		ctx.tryCall(ChannelsService, "post", { author: CITY, text: fill(court.texts.kept, values) });
		ctx.emit("brake_court_kept", { fromLevel: session.fromLevel, holder: session.holder, door: session.door });
	} else {
		ctx.call(LedgerService, "burn", { account: session.holder, amount: court.penalty, reason: "brake-court" });
		ctx.tryCall(ChannelsService, "post", { author: CITY, text: fill(court.texts.fined, values) });
		ctx.emit("brake_court_fined", { fromLevel: session.fromLevel, holder: session.holder, door: session.door, lacking: still, penalty: court.penalty });
	}
	ctx.state.court = undefined;
	ctx.state.nextCourt.set(session.fromLevel, ctx.tick + court.everyMinutes);
}

// One act's court at the end of a tick: its verdict when its grace has run out, or its call when one is due.
function step(ctx: RunFrameCtx, fromLevel: number, court: Court): void {
	const session = ctx.state.court;
	if (session?.fromLevel === fromLevel) {
		if (ctx.tick >= session.until) judge(ctx, session, court);
		return;
	}
	const due = ctx.state.nextCourt.get(fromLevel) ?? 0;
	if (session === undefined && ctx.tick >= due && actRuns(ctx, fromLevel)) call(ctx, fromLevel, court);
}

/**
 * The courts of the braked acts at the end of a tick: a verdict when a grace has run out, a new call when one is due.
 * @param ctx - The arena's context.
 */
export function runCourts(ctx: RunFrameCtx): void {
	for (const act of ctx.options.acts) {
		if (act.court !== undefined && ctx.state.braked.has(act.fromLevel)) step(ctx, act.fromLevel, act.court);
	}
}

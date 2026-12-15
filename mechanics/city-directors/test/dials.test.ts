// SPDX-License-Identifier: LicenseRef-SUL-1.0
import { describe, expect, it } from "vitest";
import { Value } from "typebox/value";
import { DEFAULT_DIRECTION, directionDial, directionLevelOf, FIGURE_ALONE, FULL_DIRECTION } from "../src/index.ts";

describe("the drama dials (issue #20)", () => {
	it("maps a dial to the defined step at or below it", () => {
		expect([0, 3, 4, 5, 6, 7, 8, 9, 10].map(directionLevelOf)).toEqual([0, 0, 4, 4, 6, 6, 8, 8, 10]);
	});

	it("keeps the old thresholds", () => {
		expect([DEFAULT_DIRECTION, FIGURE_ALONE, FULL_DIRECTION]).toEqual([4, 6, 10]);
	});

	it("builds a param from 0 to 10 with the default 4 and the game's description", () => {
		const dial = directionDial("How strongly the gamemaker steers.");
		expect(dial).toMatchObject({ minimum: 0, maximum: 10, default: 4, description: "How strongly the gamemaker steers." });
		expect(Value.Check(dial, 11)).toBe(false);
		expect(Value.Check(dial, 10)).toBe(true);
	});
});

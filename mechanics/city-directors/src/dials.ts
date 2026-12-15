// SPDX-License-Identifier: LicenseRef-SUL-1.0
/**
 * The two drama dials of a game with a gamemaker and cast figures (issue #20): how hard the gamemaker steers
 * (`gmDirection`) and how strongly a resident plays its figure (`figureDirection`), both from 0 to 10. City of Keys
 * and Whispers take them from here, so a game reads the same steps the same way.
 */
import { Type, type TInteger } from "typebox";
import { DIRECTION_LEVELS, type DirectionLevel } from "./gamemaker/spec.ts";

/**
 * The default of both dials (old `DEFAULT_DIRECTION`).
 *
 * @public
 */
export const DEFAULT_DIRECTION = 4;

/**
 * From this gamemaker direction the gamemaker is an author with ultimatums, and residents may refuse its orders (old
 * `FULL_DIRECTION`).
 *
 * @public
 */
export const FULL_DIRECTION = 10;

/**
 * From this figure direction a figure speaks for itself, with no persona beside it (old `led`).
 *
 * @public
 */
export const FIGURE_ALONE = 6;

/**
 * The defined step of the gamemaker's direction at or below a dial (old `directionLevel`).
 *
 * @param dial - The dial, 0 to 10.
 * @returns The highest step of {@link DIRECTION_LEVELS} that is not above the dial.
 * @example
 * ```ts
 * directionLevelOf(7); // 6
 * ```
 *
 * @public
 */
export function directionLevelOf(dial: number): DirectionLevel {
	return DIRECTION_LEVELS.filter((level) => level <= dial).at(-1) ?? 0;
}

/**
 * The param of one dial: an integer from 0 to 10 with the default {@link DEFAULT_DIRECTION}.
 *
 * @param description - What the dial steers in this game.
 * @returns The Typebox schema of the param.
 * @example
 * ```ts
 * Type.Object({ gmDirection: directionDial("How strongly the gamemaker steers.") });
 * ```
 *
 * @public
 */
export function directionDial(description: string): TInteger {
	return Type.Integer({ minimum: 0, maximum: 10, default: DEFAULT_DIRECTION, description });
}

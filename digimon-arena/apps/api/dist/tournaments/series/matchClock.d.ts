import type { Queryable } from "../../db/migrator.js";
import type { MatchClockContext } from "../rules/clocks.js";
/**
 * Everything {@link seriesDurationFor} needs about ONE match, read in a single query.
 *
 * `isFinal` is derived from the bracket's own shape rather than stored: a bracket phase's
 * `planned_rounds` is its round count, so the match in the last round is the deciding one. Reading
 * it this way means a cut of any size gets the right answer without anybody having to remember to
 * flag the final when the bracket is drawn.
 *
 * A match with no phase — the legacy single-elimination bracket, which predates phases — reports
 * `phaseKind: null`, and the caller's structure fallback decides for it, exactly as before.
 */
export declare function matchClockContext(db: Queryable, matchId: string): Promise<MatchClockContext | undefined>;
//# sourceMappingURL=matchClock.d.ts.map
import type { Seat } from "@aegis/shared";
import type { Decklist } from "../../engine/setup.js";
import type { HeuristicProgram } from "./heuristic.js";
/** Same engine, action cap and seeded tie jitter for the candidate and current default control. */
export declare function runResidualMatch(input: {
    seed: number;
    learnerSeat: Seat;
    decks: readonly [Decklist, Decklist];
    program: HeuristicProgram;
    opponent?: "balanced" | "heuristic";
    opponentProgram?: HeuristicProgram;
    turnLimit?: number;
    captureTraces?: boolean;
}): Promise<{
    result: import("../matchHarness.js").MatchResult;
    valid: boolean;
    decisions: number;
    traces: unknown[];
    searches: never[];
}>;
//# sourceMappingURL=residualMatch.d.ts.map
import type { Seat } from "@aegis/shared";
import type { Decklist } from "../../engine/testDecks.js";
import { type MatchResult } from "../matchHarness.js";
import { type HeuristicProgram } from "./heuristic.js";
import { type SearchReport } from "./mcts.js";
export interface EvolutionMatchOptions {
    seed: number;
    decks: readonly [Decklist, Decklist];
    learnerSeat: Seat;
    program: HeuristicProgram;
    opponentProgram?: HeuristicProgram;
    mcts?: {
        simulations: number;
        seed: number;
        reusePrefixActions?: boolean;
        omitRolloutHandAffordances?: boolean;
        startAfterDecisions?: number;
        maxSearches?: number;
        rolloutTurns?: number;
        maxRolloutDecisions?: number;
    };
    teacher?: {
        simulations: number;
        seed: number;
        maxSearches: number;
        every: number;
        rolloutTurns?: number;
    };
    turnLimit?: number;
    captureTraces?: boolean;
    onSearch?: (report: SearchReport) => void;
}
export declare function validEvolutionGame(result: MatchResult): boolean;
/** Reconstruct a live engine (including private ledgers/queued effects) by exact replay.
 * The prefix is restoration machinery, never supplied as an observation to search.
 * After restoration all rollout choices see filtered training observations only.
 */
export declare function runEvolutionMatch(options: EvolutionMatchOptions): Promise<{
    result: MatchResult;
    valid: boolean;
    traces: unknown[];
    searches: SearchReport[];
    decisions: number;
    restoration: {
        replays: number;
        replayedWindows: number;
        reusedActionIndices: number;
        reusedMainCatalogs: number;
        enumeratedMainCatalogs: number;
        leafEvaluations: number;
        prefixMs: number;
        rolloutMs: number;
        rolloutDecisions: number;
    };
    teacher: {
        searches: number;
        failures: number;
    } | undefined;
}>;
//# sourceMappingURL=evolutionMatch.d.ts.map
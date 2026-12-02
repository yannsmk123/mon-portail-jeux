import type { Seat } from "@aegis/shared/schema/enums";
import { type SearchReport } from "#api/bot/evolution/mcts";
import type { MctsResidualMatchOptions } from "#api/bot/evolution/MctsResidualMatchOptions";
export declare function runMctsResidualMatch(options: MctsResidualMatchOptions): Promise<{
    result: import("#api/bot/matchHarness").MatchResult;
    valid: boolean;
    decisions: number;
    traces: unknown[];
    searches: (SearchReport & {
        seat: Seat;
        elapsedMs: number;
    })[];
    snapshotRestorations: number;
    simulationFailures: {
        reason: string;
        failures: string[];
        turn: number;
    }[];
    searchFailures: string[];
}>;
//# sourceMappingURL=runMctsResidualMatch.d.ts.map
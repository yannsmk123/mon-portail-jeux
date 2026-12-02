import type { Decklist } from "#api/engine/setup";
import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
export declare function generateComboPilotPrograms(input: {
    version: string;
    deck: Decklist;
    name: string;
    generic: HeuristicProgram;
}): {
    strategy: string;
    program: HeuristicProgram;
}[];
//# sourceMappingURL=generateComboPilotPrograms.d.ts.map
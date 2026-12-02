import type { Decklist } from "#api/engine/setup";
import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
export declare function generatePilotPrograms(input: {
    deck: Decklist;
    name: string;
    generic: HeuristicProgram;
}): {
    strategy: string;
    program: HeuristicProgram;
}[];
//# sourceMappingURL=generatePilotPrograms.d.ts.map
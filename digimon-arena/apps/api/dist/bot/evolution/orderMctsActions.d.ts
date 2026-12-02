import type { TrainingWindow } from "#api/bot/training/policy";
import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
type Params = {
    window: TrainingWindow;
    program: HeuristicProgram;
};
export declare function orderMctsActions(input: Params): TrainingWindow;
export {};
//# sourceMappingURL=orderMctsActions.d.ts.map
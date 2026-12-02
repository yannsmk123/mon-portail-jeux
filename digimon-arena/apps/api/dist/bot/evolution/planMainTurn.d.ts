import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
import type { TurnPlannerParameters } from "#api/bot/evolution/defaultTurnPlannerParameters";
import type { TrainingWindow } from "#api/bot/training/policy";
export interface PlannedMainTurn {
    index: number;
    value: number;
    sequence: number[];
}
export declare function planMainTurn(input: {
    program: HeuristicProgram;
    window: TrainingWindow;
    parameters: TurnPlannerParameters;
}): PlannedMainTurn;
//# sourceMappingURL=planMainTurn.d.ts.map
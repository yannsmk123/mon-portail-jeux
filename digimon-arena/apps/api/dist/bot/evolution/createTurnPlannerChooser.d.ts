import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
import { type TurnPlannerParameters } from "#api/bot/evolution/defaultTurnPlannerParameters";
import type { ChooseTrainingAction } from "#api/bot/training/policy";
export declare function createTurnPlannerChooser(input: {
    program: HeuristicProgram;
    seed?: number;
    parameters?: TurnPlannerParameters;
}): ChooseTrainingAction;
//# sourceMappingURL=createTurnPlannerChooser.d.ts.map
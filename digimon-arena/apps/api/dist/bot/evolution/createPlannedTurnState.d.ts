import type { TrainingAction } from "#api/bot/training/actions";
import type { TrainingObservation } from "#api/bot/training/observation";
import type { TrainingWindow } from "#api/bot/training/policy";
export interface PlannedTurnState {
    observation: TrainingObservation;
    actions: readonly TrainingAction[];
    ended: boolean;
    memoryGiven?: number;
    won: boolean;
    plannedPermanents: number;
}
export declare function createPlannedTurnState(window: TrainingWindow): PlannedTurnState;
//# sourceMappingURL=createPlannedTurnState.d.ts.map
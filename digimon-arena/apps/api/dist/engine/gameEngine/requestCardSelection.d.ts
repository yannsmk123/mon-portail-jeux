import type { Seat } from "@aegis/shared";
import type { DecisionSelectionGoal } from "@aegis/shared/protocol/DecisionSelectionGoal";
import type { GameEngine } from "#api/engine/GameEngine";
type CardSelectionParams = {
    seat: Seat;
    candidateInstanceIds: string[];
    min: number;
    max: number;
    promptText: string;
    source: {
        sourceCardId: string;
        sourceInstanceId: string;
        sourcePermanentId: string;
    };
    selectionGoal?: DecisionSelectionGoal;
    declinesCost?: boolean;
};
export declare function requestCardSelection(engine: GameEngine, { seat, candidateInstanceIds, min, max, promptText, source, selectionGoal, declinesCost }: CardSelectionParams): Promise<string[]>;
export {};
//# sourceMappingURL=requestCardSelection.d.ts.map
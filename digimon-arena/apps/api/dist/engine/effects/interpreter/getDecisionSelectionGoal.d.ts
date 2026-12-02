import type { Action } from "@aegis/shared/effects/ir/actions/action";
import { DecisionSelectionGoal } from "@aegis/shared/protocol/DecisionSelectionGoal";
interface GetDecisionSelectionGoalParams {
    action: Action;
}
export declare function getDecisionSelectionGoal({ action, }: GetDecisionSelectionGoalParams): DecisionSelectionGoal | undefined;
export {};
//# sourceMappingURL=getDecisionSelectionGoal.d.ts.map
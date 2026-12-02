import type { Action } from "@aegis/shared/effects/ir/actions/action";
import type { DecisionEffectSummary } from "@aegis/shared/protocol/DecisionEffectSummary";
interface GetSubTriggerDecisionSummaryParams {
    action: Extract<Action, {
        kind: "SubTrigger";
    }>;
}
export declare function getSubTriggerDecisionSummary({ action }: GetSubTriggerDecisionSummaryParams): DecisionEffectSummary;
export {};
//# sourceMappingURL=getSubTriggerDecisionSummary.d.ts.map
import type { Action } from "@aegis/shared/effects/ir/actions/action";
import type { DecisionEffectSummary } from "@aegis/shared/protocol/DecisionEffectSummary";
interface GetDecisionActionSummaryParams {
    action: Action;
}
export declare function getDecisionActionSummary({ action }: GetDecisionActionSummaryParams): DecisionEffectSummary;
export {};
//# sourceMappingURL=getDecisionActionSummary.d.ts.map
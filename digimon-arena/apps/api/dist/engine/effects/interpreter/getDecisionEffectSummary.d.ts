import type { Action } from "@aegis/shared/effects/ir/actions/action";
import type { Cost } from "@aegis/shared/effects/ir/predicates/costs";
import type { DecisionEffectSummary } from "@aegis/shared/protocol/DecisionEffectSummary";
interface GetDecisionEffectSummaryParams {
    actions: readonly Action[];
    cost?: Cost;
}
export declare function getDecisionEffectSummary({ actions, cost }: GetDecisionEffectSummaryParams): DecisionEffectSummary;
export {};
//# sourceMappingURL=getDecisionEffectSummary.d.ts.map
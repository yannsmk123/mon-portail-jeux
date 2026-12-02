import type { Action } from "@aegis/shared/effects/ir/actions/action";
import type { Cost } from "@aegis/shared/effects/ir/predicates/costs";
import type { SingleHandCostBenefit } from "@aegis/shared/protocol/SingleHandCostBenefit";
interface GetSingleHandCostBenefitParams {
    actions: readonly Action[];
    cost?: Cost;
}
export declare function getSingleHandCostBenefit({ actions, cost, }: GetSingleHandCostBenefitParams): SingleHandCostBenefit | undefined;
export {};
//# sourceMappingURL=getSingleHandCostBenefit.d.ts.map
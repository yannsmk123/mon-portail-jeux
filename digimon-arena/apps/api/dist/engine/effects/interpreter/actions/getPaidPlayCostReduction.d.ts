import type { Action } from "@aegis/shared";
import type { EffectContext } from "#api/engine/effects/EffectContext";
type GetPaidPlayCostReductionParams = {
    ctx: EffectContext;
    action: Extract<Action, {
        kind: "PlayWithoutCost";
    }>;
};
export declare function getPaidPlayCostReduction({ ctx, action }: GetPaidPlayCostReductionParams): number | undefined;
export {};
//# sourceMappingURL=getPaidPlayCostReduction.d.ts.map
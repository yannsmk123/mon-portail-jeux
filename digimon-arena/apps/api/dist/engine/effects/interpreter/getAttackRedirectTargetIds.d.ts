import type { ActionBase } from "@aegis/shared/effects/ir/actions/base";
import type { Action } from "@aegis/shared/effects/ir/actions/action";
import type { EffectContext } from "#api/engine/effects/context/effectContext";
type Params = {
    ctx: EffectContext;
    actions: readonly Action[];
    activation?: ActionBase;
};
export declare function getAttackRedirectTargetIds({ ctx, actions, activation }: Params): string[];
export {};
//# sourceMappingURL=getAttackRedirectTargetIds.d.ts.map
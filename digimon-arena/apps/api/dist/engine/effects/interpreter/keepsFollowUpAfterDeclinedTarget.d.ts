import type { EffectContext } from "#api/engine/effects/EffectContext";
import type { CardEffect } from "@aegis/shared/effects/ir/card";
type Params = {
    ctx: EffectContext;
    effect: CardEffect;
};
export declare function keepsFollowUpAfterDeclinedTarget({ ctx, effect }: Params): boolean;
export {};
//# sourceMappingURL=keepsFollowUpAfterDeclinedTarget.d.ts.map
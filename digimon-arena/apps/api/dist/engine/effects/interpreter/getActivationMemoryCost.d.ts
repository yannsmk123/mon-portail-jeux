import type { CardEffect } from "@aegis/shared/effects/ir/card";
import type { ActivationMemoryCost } from "#api/engine/effects/ActivationMemoryCost";
interface GetActivationMemoryCostParams {
    effect: CardEffect;
}
export declare function getActivationMemoryCost({ effect }: GetActivationMemoryCostParams): ActivationMemoryCost;
export {};
//# sourceMappingURL=getActivationMemoryCost.d.ts.map
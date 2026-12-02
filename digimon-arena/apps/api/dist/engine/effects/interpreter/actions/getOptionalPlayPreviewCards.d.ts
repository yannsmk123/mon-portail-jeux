import type { Action } from "@aegis/shared";
import type { EffectContext } from "#api/engine/effects/EffectContext";
type OptionalPlayPreviewCard = {
    instanceId: string;
    cardId: string;
};
type GetOptionalPlayPreviewCardsParams = {
    ctx: EffectContext;
    action: Action;
};
export declare function getOptionalPlayPreviewCards({ ctx, action, }: GetOptionalPlayPreviewCardsParams): Promise<OptionalPlayPreviewCard[] | undefined>;
export {};
//# sourceMappingURL=getOptionalPlayPreviewCards.d.ts.map
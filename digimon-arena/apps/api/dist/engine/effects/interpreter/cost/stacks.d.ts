import type { EffectContext } from "../../EffectContext.js";
import type { Cost, Permanent } from "@aegis/shared";
/**
 * Pay by trashing the top card of the breeding area.
 */
export declare function payTrashBreedingCost(ctx: EffectContext): Promise<boolean>;
/**
 * Pay by trashing the bottom face-down card under a Tamer or Digimon.
 */
export declare function payTrashBottomFaceDownCost(ctx: EffectContext, cost: Cost): Promise<boolean>;
/** A top-to-bottom restack cost whose printed text picks any matching Digimon rather than "this" one. */
export declare function rotatesChosenStack(cost: Cost): boolean;
/**
 * The source permanent a "this Digimon's top stacked card" restack cost rotates, or undefined when
 * it has no stack or fails the printed qualifier ("this [CS] trait Digimon", BT22-044).
 */
export declare function selfRestackHost(ctx: EffectContext, cost: Cost): Permanent | undefined;
/**
 * Pay by rotating a permanent's own top card to the bottom of its stack.
 */
export declare function payPlaceOwnTopAtStackBottomCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}): Promise<boolean>;
/**
 * Pay by playing a card out of a digivolution stack.
 */
export declare function payPlayFromDigivolutionCardsCost(ctx: EffectContext, cost: Cost, out?: {
    paidCount: number;
}): Promise<boolean>;
//# sourceMappingURL=stacks.d.ts.map
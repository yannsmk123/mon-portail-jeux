import type { EffectContext } from "../../EffectContext.js";
import type { Cost } from "@aegis/shared";
/**
 * Pay by flipping the top face-up security card face down.
 */
export declare function payFlipSecurityCost(ctx: EffectContext): Promise<boolean>;
/**
 * Pay by trashing the top card of one's own security stack.
 */
export declare function payTrashSecurityTopCost(ctx: EffectContext): Promise<boolean>;
/**
 * Pay by trashing the top security card of BOTH players.
 */
export declare function payTrashBothSecurityTopCost(ctx: EffectContext): Promise<boolean>;
/**
 * Pay by taking a security card into hand.
 */
export declare function paySecurityToHandCost(ctx: EffectContext, cost: Cost): Promise<boolean>;
/**
 * Pay by placing a permanent, its top card alone, or its top digivolution card into security.
 */
export declare function payPlaceAsSecurityCost(ctx: EffectContext, cost: Cost): Promise<boolean>;
//# sourceMappingURL=security.d.ts.map
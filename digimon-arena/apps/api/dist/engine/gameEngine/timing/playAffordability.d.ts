import { type CardInstance } from "@aegis/shared";
import type { GameEngine } from "../../GameEngine.js";
/**
 * Prove impossibility without paying a cost or suppressing an unknown reduction route.
 * This bound covers a single self reducer. Other pay-time effects can change its
 * payment resources or memory, so those continue through authoritative resolution.
 */
export declare function minimumDeferredPlayCost(engine: GameEngine, instance: CardInstance, baseCost: number): number | undefined;
//# sourceMappingURL=playAffordability.d.ts.map
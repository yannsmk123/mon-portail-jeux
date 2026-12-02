import type { Permanent } from "../schema/Permanent.js";
import type { CardInstance } from "../schema/CardInstance.js";
type DigivolutionBase = Pick<Permanent, "inBreeding" | "topCard"> & {
    stack: readonly CardInstance[];
};
/**
 * Cost adjustments printed on the card being digivolved into that inspect the
 * live base stack. This is shared because the server charges the adjusted cost
 * while the client must present that same cost before sending the intent.
 */
export declare function intrinsicDigivolutionCostReductionFor(evolvingCardId: string, base: DigivolutionBase): number;
export {};
//# sourceMappingURL=digivolution.d.ts.map
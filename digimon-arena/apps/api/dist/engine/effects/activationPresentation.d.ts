import type { EffectContext } from "./EffectContext.js";
/**
 * A pending optional clause is explained by its decision. Public effect narration starts
 * only when processing is accepted, before its costs or results mutate the board. Context
 * copies retain the callback, so a compiled action and its enclosing clause share one receipt.
 */
export declare function observeEffectActivation(ctx: EffectContext, deferred: boolean, announce: () => void): {
    accept: () => void;
    accepted: () => boolean;
    restore: () => void;
};
//# sourceMappingURL=activationPresentation.d.ts.map
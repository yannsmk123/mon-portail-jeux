import type { Action, CardEffect } from "@aegis/shared";
import type { EffectContext } from "../EffectContext.js";
/** Runs one action, returning true when the remaining actions in the sequence must abort. */
export type ActionRunner = (ctx: EffectContext, action: Action) => Promise<boolean>;
/** Runs one whole CardEffect: its gate, its cost, then its actions in order. */
export type EffectRunner = (ctx: EffectContext, effect: CardEffect) => Promise<void>;
/**
 * What `runAction` works out before dispatching that a case body still needs.
 */
export interface ActionScope {
    /** The `for each ...` multiplier, or undefined when the action carries no scaling clause. */
    scale: number | undefined;
    /**
     * Permanents suspended by an Attack's OWN suspend cost, whose suspend triggers were held back
     * until the attack is declared so a watcher cannot interrupt the declaration.
     */
    deferredCostSuspensions: string[];
}
/** Called by `runAction.ts` at load time. */
export declare function installActionRunner(runner: ActionRunner): void;
/** Called by `effect.ts` at load time. */
export declare function installEffectRunner(runner: EffectRunner): void;
export declare const runAction: ActionRunner;
export declare const runEffect: EffectRunner;
//# sourceMappingURL=dispatch.d.ts.map
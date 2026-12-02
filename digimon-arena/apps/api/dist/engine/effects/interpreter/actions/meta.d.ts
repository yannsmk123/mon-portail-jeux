import type { EffectContext } from "../../EffectContext.js";
import type { Action } from "@aegis/shared";
/**
 * Actions that can declare an attack before they finish. The effect's later actions run
 * right after that declaration, before the battle (Q4962).
 */
export declare function mayDeclareAttack(action: Action): boolean;
/**
 * Whether a self "activate this Digimon's [X] effect" action has any effect it may activate.
 * When none can activate, the action can't be used, so its "by" cost is never paid (KB Q5749).
 */
export declare function canReactivateOwnEffect(ctx: EffectContext, action: Extract<Action, {
    kind: "ReactivateEffect";
}>): boolean;
export declare function runMetaAction(ctx: EffectContext, action: Action): Promise<boolean>;
//# sourceMappingURL=meta.d.ts.map
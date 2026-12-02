import type { EffectContext } from "../../EffectContext.js";
import type { Action } from "@aegis/shared";
/**
 * Run a single Action against the live context.
 * Returns `true` when the action was an optional that was declined AND
 * `abortOnDecline` is set — the caller should stop processing further actions.
 */
export declare function runAction(ctx: EffectContext, action: Action): Promise<boolean>;
//# sourceMappingURL=runAction.d.ts.map
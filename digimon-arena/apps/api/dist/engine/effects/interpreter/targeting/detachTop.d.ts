import type { Action } from "@aegis/shared";
import type { EffectContext } from "../../EffectContext.js";
type SecurityManipulation = Extract<Action, {
    kind: "SecurityManipulation";
}>;
export declare function isDetachTopAction(action: Action): action is SecurityManipulation;
/**
 * "The top card of a Digimon" needs cards under it (BT9-044 Q1840, BT17-098 Q2892, EX13-032
 * Q7307). A detach-top action with no source that has digivolution cards cannot be activated,
 * so its optional prompt must not be raised.
 */
export declare function canDetachPermanentTop(ctx: EffectContext, action: SecurityManipulation): boolean;
/** True when `actions` is non-empty and made only of detach-top actions that cannot run. */
export declare function onlyInfeasibleDetachTop(ctx: EffectContext, actions: readonly Action[]): boolean;
export {};
//# sourceMappingURL=detachTop.d.ts.map
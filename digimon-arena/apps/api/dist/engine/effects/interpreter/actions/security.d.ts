import type { EffectContext } from "../../EffectContext.js";
import { type ActionScope } from "../dispatch.js";
import { type Action } from "@aegis/shared";
/** ST23-05: optional trash of a most-security player's top, then ＜Recovery +N＞. */
export declare function runRecoverByTrashingMostSecurity(ctx: EffectContext, action: Extract<Action, {
    kind: "RecoverByTrashingMostSecurity";
}>): Promise<void>;
export declare function runRecover(ctx: EffectContext, action: Extract<Action, {
    kind: "Recover";
}>): Promise<void>;
/** Security-stack manipulation: shuffle / trash top N / place cards as security. */
export declare function runSecurityManipulation(ctx: EffectContext, action: Extract<Action, {
    kind: "SecurityManipulation";
}>): Promise<void>;
export declare function runSecurityAction(ctx: EffectContext, action: Action, scope: ActionScope): Promise<boolean>;
//# sourceMappingURL=security.d.ts.map
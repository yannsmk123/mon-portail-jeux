import type { EffectContext } from "../../EffectContext.js";
import type { ActionScope } from "../dispatch.js";
import type { Action } from "@aegis/shared";
export declare function isBlitzGrant(action: Action): boolean;
/**
 * The ＜Blitz＞ keyword record doubles as the "has ＜Blitz＞" fact other cards read; the
 * resolving effect that grants it is also the one that processes it. A grant made while a
 * Digimon would digivolve (EX2-056) is a gained "[When Digivolving] ＜Blitz＞", so it waits
 * for that Digimon's When Digivolving window instead.
 */
export declare function processBlitzGrant(ctx: EffectContext, permanentIds: readonly string[]): Promise<void>;
type AttackAction = Extract<Action, {
    kind: "Attack";
}>;
/**
 * Whether some Digimon this action names could declare its attack right now: not suspended or
 * barred from attacking, and with a legal target. Q2490: a "may attack" effect does not let a
 * Digimon that can't attack attack, so its "you may" has nothing to offer.
 */
export declare function canAttemptAttack(ctx: EffectContext, action: AttackAction): boolean;
export declare function runCombatAction(ctx: EffectContext, action: Action, scope: ActionScope): Promise<boolean>;
export {};
//# sourceMappingURL=combat.d.ts.map
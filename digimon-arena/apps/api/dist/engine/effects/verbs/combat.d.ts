import { type AttackTarget } from "@aegis/shared";
import type { ForceAttackOptions } from "../context/primitives/index.js";
import type { PrimitivesContext } from "./context.js";
/**
 * Redirecting, adding to and ending an attack in flight.
 */
export declare function createCombatVerbs(pc: PrimitivesContext): {
    forceAttack: (attackerPermanentId: string, opts?: ForceAttackOptions & {
        /** Replaces the target prompt; `undefined` declines the attack before declaration. */
        chooseTarget?: (candidates: string[]) => Promise<string | undefined>;
    }) => Promise<void>;
    canForceAttack: (attackerPermanentId: string, opts?: ForceAttackOptions) => boolean;
    blitzAttack: (attackerPermanentId: string, opts?: ForceAttackOptions) => Promise<void>;
    isAttackResolving: () => boolean;
    isAttackTargetLocked: (attackerPermanentId?: string | undefined) => boolean;
    currentAttackTarget: () => AttackTarget | undefined;
    redirectAttack: (candidatePermanentIds: string[], opts?: {
        chooserSeat?: import("@aegis/shared").Seat;
        optional?: boolean;
    }) => Promise<void>;
};
//# sourceMappingURL=combat.d.ts.map
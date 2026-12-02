import { Permanent, EffectDuration, type Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Tokens are the only cards that do not come from a deck, so they are the only way a battle area
 * grows without bound. The rules set no limit (CR 3-4-8-2). This cap sits far above any real game
 * and stops a runaway token loop from inflating match state before the loop guard ends it.
 */
export declare const MAX_TOKENS_PER_BATTLE_AREA = 30;
/**
 * Installing sub-triggers and replacement effects that fire later.
 */
export declare function createDelayedVerbs(pc: PrimitivesContext): {
    subscribeSubTrigger: (sub: import("../EffectContext.js").SubTriggerInstall) => number;
    subscribeReplacement: (sub: import("../EffectContext.js").ReplacementInstall) => number;
    playToken: (seat: Seat, tokenName: string, opts?: {
        payCost?: boolean;
        suspended?: boolean;
        keywords?: Array<{
            keyword: string;
            amount?: number;
            specifiers?: string[];
        }>;
    }) => Promise<Permanent | undefined>;
    modifySecurityDp: (seat: Seat, delta: number, opts?: {
        continuous?: boolean;
        duration?: EffectDuration;
    }) => void;
    forceBattle: (attackerPermanentId: string, defenderPermanentId: string, opts?: {
        comparison?: "digivolutionCards";
    }) => Promise<void>;
    addDeletionMaxDp: (target: {
        seat: Seat;
    } | {
        permanentId: string;
    }, delta: number) => void;
    deletionMaxDpBonus: (seat: Seat, sourcePermanentId?: string) => number;
    addDpDeleteBudget: (permanentId: string, amount: number) => void;
    dpDeleteBudgetBonus: (permanentId: string) => number;
};
//# sourceMappingURL=delayed.d.ts.map
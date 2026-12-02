import type { Permanent, Seat } from "@aegis/shared";
import type { ReplacementSubscriptionPrevent } from "./subtriggers.js";
export declare const EVADE_EFFECT_TEXT = "\uFF1CEvade\uFF1E: you may suspend this Digimon to prevent its deletion.";
/**
 * CR §16-22: ＜Evade＞ as a deletion prevention inside the leave consult, so the affected player
 * orders it with the other reactions to the same deletion (＜Decode＞, "would leave" effects —
 * KB Q6789, Q6884) instead of it always resolving after them.
 */
export declare function evadeLeaveReplacements(permanentIds: readonly string[], deps: {
    permanentById(id: string): Permanent | undefined;
    hasEvade(id: string): boolean;
    canSuspend(permanent: Permanent): boolean;
    /** Ask the controller through the evadePrompt/respondEvade window. */
    decide(seat: Seat, permanentId: string): Promise<boolean>;
    /** Suspend as the controller's effect; true when the Digimon actually suspended. */
    suspend(permanentId: string, seat: Seat): Promise<boolean>;
}): ReplacementSubscriptionPrevent[];
//# sourceMappingURL=evade.d.ts.map
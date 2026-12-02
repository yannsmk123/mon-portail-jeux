import type { GameState, Seat, IntentResult } from "@aegis/shared";
import type { GameStateAccess } from "../state/access.js";
import type { CombatController } from "../combat/controller.js";
import type { ContinuousLegalityReader } from "../combat/legality.js";
/**
 * Combat-decision verb implementations: respondAlliance, respondEvade,
 * respondBarrier. These mirror the block.ts pattern — the CombatController holds
 * the open decision window, and these verbs validate the seat/window and then
 * resolve it.
 */
export interface CombatDecisionDeps {
    readonly state: GameState;
    readonly access: GameStateAccess;
    readonly combat: CombatController;
    /** Effective Digimon kind includes Tamers transformed by continuous effects. */
    readonly continuous: ContinuousLegalityReader;
}
/** Choose an ally (or pass) for ＜Alliance＞. */
export declare function applyRespondAlliance(deps: CombatDecisionDeps, seat: Seat, intent: {
    allyPermanentId?: string;
}): IntentResult;
/** Accept or reject ＜Evade＞ suspension-to-prevent-deletion. */
export declare function applyRespondEvade(deps: CombatDecisionDeps, seat: Seat, intent: {
    permanentId: string;
    accept: boolean;
}): IntentResult;
/** Accept or reject ＜Barrier＞ trash-security-to-prevent-deletion. */
export declare function applyRespondBarrier(deps: CombatDecisionDeps, seat: Seat, intent: {
    permanentId: string;
    accept: boolean;
}): IntentResult;
//# sourceMappingURL=combatDecisions.d.ts.map
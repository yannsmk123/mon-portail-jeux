import { type GameState, type Seat, type AttackTarget, type IntentResult, type RejectReason } from "@aegis/shared";
import type { GameStateAccess } from "../state/access.js";
import type { CombatController } from "../combat/controller.js";
import { type ContinuousLegalityReader } from "../combat/legality.js";
/**
 * The `attack` player verb (subsystem: attack-and-block).
 *
 * Mirrors the source attack entry: TurnStateMachine.OnClick_SetAttack_RPC ->
 * AttackPermanentAction -> SetAttackingPermaent -> AttackProcess.Attack
 * already chosen the attacker and the target; the server re-validates everything.
 *
 * Validation order matches the API-CONTRACT "Intent validation contract"
 * (section 4): seat/turn -> phase -> no open decision/attack -> legality. On any
 * failure it returns a stable RejectReason and mutates nothing. On success it
 * kicks off combat (which may open a block window and await the defender) and
 * returns ok immediately; combat's state changes sync as Colyseus deltas.
 */
export interface AttackIntent {
    attackerPermanentId: string;
    target: AttackTarget;
    /** A ＜Vortex＞ keyword attack declaration (Digimon-only target unless relaxed); see legality. */
    vortex?: boolean;
}
export interface AttackDeps {
    readonly state: GameState;
    readonly access: GameStateAccess;
    readonly combat: CombatController;
    /** Surface a fatal error from the async combat continuation (the room logs it). */
    onCombatError: (err: unknown) => void;
    /** Re-evaluate phase ownership only after every attack effect has finished resolving. */
    onCombatComplete?: () => void;
    /** Shared continuous-rule reader (ledger): "can't attack"/"can't attack players". */
    readonly continuous?: ContinuousLegalityReader;
}
/**
 * Validate an attack against current state. Returns `null` when legal, or the
 * RejectReason for the first failed check. Exposed for reuse/testing.
 */
export declare function validateAttack(deps: AttackDeps, seat: Seat, intent: AttackIntent): RejectReason | null;
/**
 * Apply a validated attack: start the combat lifecycle. Returns ok synchronously;
 * the (possibly block-window-awaiting) resolution runs as a continuation.
 */
export declare function applyAttack(deps: AttackDeps, seat: Seat, intent: AttackIntent): IntentResult;
//# sourceMappingURL=attack.d.ts.map
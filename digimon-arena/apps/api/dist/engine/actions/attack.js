import { Phase, } from "@aegis/shared";
import { canAttackerDeclare, canAttackTarget } from "../combat/legality.js";
/**
 * Validate an attack against current state. Returns `null` when legal, or the
 * RejectReason for the first failed check. Exposed for reuse/testing.
 */
export function validateAttack(deps, seat, intent) {
    const { state, access } = deps;
    // 1. Seat / turn / phase. Attacking is a Main-phase verb of the turn player.
    if (state.turnSeat !== seat) {
        return "not-your-turn";
    }
    if (state.phase !== Phase.Main) {
        return "wrong-phase";
    }
    // Vortex is an end-of-your-turn keyword attack; its public declaration is
    // synthesized by the end-turn effect rather than accepted as a forged Main intent.
    if (intent.vortex === true) {
        return "wrong-phase";
    }
    // 2. No attack may begin while an effect is waiting on a Decision. Attacking is a Main-phase
    //    action like play/digivolve/activate, and every one of those gates here (the API-CONTRACT
    //    validation contract, and this function's own doc comment above). Attacking is the worst
    //    one to let through: it opens a combat window — block, counter, battle, security — on top
    //    of an effect resolution that is still suspended waiting for its answer.
    if (state.pendingDecision !== undefined) {
        return "decision-pending";
    }
    // 3. No attack may begin while another is mid-resolution (source
    //    Permanent.CanAttack: `if (attackProcess.IsAttacking) return false`).
    if (deps.combat.isAttacking) {
        return "wrong-phase";
    }
    // 4. Attacker legality (own, battle-area Digimon, unsuspended).
    const attacker = access.permanentById(intent.attackerPermanentId);
    if (attacker === undefined) {
        return "illegal-target";
    }
    const attackerReject = canAttackerDeclare(access, seat, attacker, deps.continuous, intent.vortex);
    if (attackerReject !== null) {
        return attackerReject;
    }
    // 5. Target legality (player, or an opponent's suspended battle-area Digimon). A ＜Vortex＞
    // §11-2-3 limits a declaration to one Digimon, not one attack per Digimon per turn.
    // Suspension and an in-progress attack are checked above; an unsuspended survivor
    // of an attack without suspending may declare another attack.
    //    declaration (intent.vortex) restricts the player target unless a grant relaxes it.
    return canAttackTarget(access, seat, attacker, intent.target, deps.continuous, intent.vortex);
}
/**
 * Apply a validated attack: start the combat lifecycle. Returns ok synchronously;
 * the (possibly block-window-awaiting) resolution runs as a continuation.
 */
export function applyAttack(deps, seat, intent) {
    const reason = validateAttack(deps, seat, intent);
    if (reason !== null) {
        return { ok: false, reason };
    }
    const attacker = deps.access.permanentById(intent.attackerPermanentId);
    if (attacker === undefined) {
        return { ok: false, reason: "illegal-target" };
    }
    void deps.combat
        .resolveAttack(seat, attacker, intent.target)
        .then(() => deps.onCombatComplete?.())
        .catch(deps.onCombatError);
    return { ok: true };
}

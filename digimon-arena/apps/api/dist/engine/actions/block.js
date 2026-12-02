import { canBlock } from "../combat/legality.js";
/** Declare `blockerPermanentId` as the blocker for the current attack. */
export function applyDeclareBlock(deps, seat, intent) {
    const reason = validateDeclareBlock(deps, seat, intent.blockerPermanentId);
    if (reason !== null) {
        return { ok: false, reason };
    }
    // resolveBlock re-checks the window/eligibility; a false return means the window
    // closed between validate and resolve (rare race) -> reject without mutation.
    const accepted = deps.combat.resolveBlock(seat, intent.blockerPermanentId);
    return accepted ? { ok: true } : { ok: false, reason: "illegal-target" };
}
/** Pass the open block window (the attack proceeds to the player / its target). */
export function applyDeclineBlock(deps, seat) {
    if (!deps.combat.hasOpenBlockWindow) {
        return { ok: false, reason: "wrong-phase" };
    }
    if (deps.combat.blockingSeat !== seat) {
        return { ok: false, reason: "not-your-turn" };
    }
    const accepted = deps.combat.resolveBlock(seat, undefined);
    return accepted ? { ok: true } : { ok: false, reason: "wrong-phase" };
}
/**
 * Validate a declareBlock. Returns null when legal, else a RejectReason:
 *   - no open window, or it is not this seat's window;
 *   - the named permanent is not a legal blocker for the current attacker.
 */
export function validateDeclareBlock(deps, seat, blockerPermanentId) {
    const { access, combat } = deps;
    if (!combat.hasOpenBlockWindow) {
        return "wrong-phase";
    }
    if (combat.blockingSeat !== seat) {
        return "not-your-turn";
    }
    const blocker = access.permanentById(blockerPermanentId);
    if (blocker === undefined) {
        return "illegal-target";
    }
    // Re-run canBlock against the live attacker for a precise rejection reason. The
    // attacker id is taken from the controller's open window (the authoritative
    // record of the in-flight attack), not guessed from the board.
    const attackerId = combat.attackingPermanentId;
    const attacker = attackerId === undefined ? undefined : access.permanentById(attackerId);
    if (attacker === undefined) {
        return "illegal-target";
    }
    return canBlock(access, attacker, blocker, deps.continuous);
}

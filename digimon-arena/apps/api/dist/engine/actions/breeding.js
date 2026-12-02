import { ArraySchema } from "@colyseus/schema";
import { CardKind, Permanent, Phase, Zone, } from "@aegis/shared";
import { definitionOf, dpOf } from "../cards/cardData.js";
import { placePermanent as appendPermanent, setBreeding, setTopCard, takeTop } from "../state/access.js";
function gateBreedingPhase(state, seat) {
    if (state.gameOver)
        return { ok: false, reason: "game-over" };
    if (state.pendingDecision !== undefined)
        return { ok: false, reason: "decision-pending" };
    if (state.turnSeat !== seat)
        return { ok: false, reason: "not-your-turn" };
    if (state.phase !== Phase.Breeding)
        return { ok: false, reason: "wrong-phase" };
    const player = state.players[seat];
    if (player === undefined)
        return { ok: false, reason: "no-such-player" };
    return { ok: true, player };
}
/**
 * Validate a hatch: it must be the turn player's breeding phase, no decision open,
 * the breeding area empty (§4-17 "only when there are no Digimon in the breeding
 * area"), and the egg deck non-empty (§4-17-2).
 */
export function validateHatchEgg(state, seat) {
    const gate = gateBreedingPhase(state, seat);
    if (!gate.ok)
        return gate;
    const { player } = gate;
    if (player.breeding !== undefined)
        return { ok: false, reason: "breeding-occupied" };
    if (player.eggDeck.length === 0)
        return { ok: false, reason: "egg-deck-empty" };
    return { ok: true, player };
}
/**
 * Hatch the top Digi-Egg into the breeding area as a face-up Permanent
 * (`inBreeding = true`). DP is seeded from the egg's definition (0 for a Lv.2
 * Digi-Egg). Returns the new permanent, or a rejection if illegal.
 */
export function applyHatchEgg(state, seat, deps) {
    const check = validateHatchEgg(state, seat);
    if (!check.ok)
        return check;
    const { player } = check;
    const egg = takeTop(player, Zone.EggDeck);
    if (egg === undefined)
        return { ok: false, reason: "egg-deck-empty" }; // unreachable post-validation
    egg.faceUp = true;
    const permanent = new Permanent();
    permanent.permanentId = deps.nextPermanentId();
    permanent.controllerSeat = seat;
    setTopCard(permanent, egg);
    permanent.stack = new ArraySchema();
    permanent.linked = new ArraySchema();
    const dp = dpOf(definitionOf(egg.cardId));
    permanent.baseDP = dp;
    permanent.currentDP = dp;
    permanent.isSuspended = false;
    permanent.inBreeding = true;
    setBreeding(player, permanent);
    deps.emit?.({ kind: "hatched", seat, cardId: egg.cardId, permanentId: permanent.permanentId });
    deps.emit?.({
        kind: "cardsMoved",
        instanceIds: [egg.instanceId],
        from: Zone.EggDeck,
        to: Zone.Breeding,
    });
    return { ok: true, outcome: { permanentId: permanent.permanentId, cardId: egg.cardId } };
}
/**
 * Validate a move: the turn player's breeding phase, no decision open, a card present
 * in the breeding area, and that card a Digimon WITH DP (§4-16-2). The intent's
 * `permanentId` must match the breeding-area permanent.
 */
export function validateMoveFromBreeding(state, seat, intent, deps) {
    const gate = gateBreedingPhase(state, seat);
    if (!gate.ok)
        return gate;
    const { player } = gate;
    const permanent = player.breeding;
    if (permanent === undefined)
        return { ok: false, reason: "breeding-empty" };
    if (permanent.permanentId !== intent.permanentId)
        return { ok: false, reason: "breeding-empty" };
    const def = definitionOf(permanent.topCard.cardId);
    // §4-16-2: only a Digimon with DP can be moved. A normal Lv.2 Digi-Egg has
    // no DP, while EX2-007 Mother D-Reaper is the explicit level-less exception:
    // it is a Digi-Egg card that has DP and official Q3276 says it can move.
    // The catalog uses 0 for both absent Digi-Egg DP and printed 0 DP.
    // Digimon cards (including Lucemon: Larva) have DP even when it is zero.
    if (!def.kinds.includes(CardKind.Digimon) && dpOf(def) <= 0) {
        return { ok: false, reason: "not-movable" };
    }
    // Seat-level move prohibition (RestrictPlay): the moving seat's own action is blocked.
    if (deps?.moveProhibited?.(state, seat, def)) {
        return { ok: false, reason: "move-prohibited" };
    }
    return { ok: true, player, permanent };
}
/**
 * Move the breeding-area Digimon to the battle area (`inBreeding = false`). Returns
 * the moved permanent, or a rejection if illegal.
 */
export function applyMoveFromBreeding(state, seat, intent, deps) {
    const check = validateMoveFromBreeding(state, seat, intent, deps);
    if (!check.ok)
        return check;
    const { player, permanent } = check;
    permanent.inBreeding = false;
    setBreeding(player, undefined);
    appendPermanent(player, permanent);
    deps.emit?.({
        kind: "movedFromBreeding",
        seat,
        permanentId: permanent.permanentId,
        cardId: permanent.topCard.cardId,
    });
    deps.emit?.({
        kind: "cardsMoved",
        instanceIds: [permanent.topCard.instanceId],
        from: Zone.Breeding,
        to: Zone.BattleArea,
    });
    return { ok: true, outcome: { permanentId: permanent.permanentId, cardId: permanent.topCard.cardId } };
}
/**
 * Whether the turn player has any legal breeding action available right now
 * (hatch or move). The engine uses this to decide whether to open the breeding
 * decision window at all (§6-4 "do nothing" is automatic when nothing else is
 * possible, so the loop need not pause for input).
 */
export function canHatch(state, seat) {
    return validateHatchEgg(state, seat).ok;
}
export function canMove(state, seat) {
    const player = state.players[seat];
    if (player === undefined || player.breeding === undefined)
        return false;
    return validateMoveFromBreeding(state, seat, {
        type: "moveFromBreeding",
        permanentId: player.breeding.permanentId,
    }).ok;
}

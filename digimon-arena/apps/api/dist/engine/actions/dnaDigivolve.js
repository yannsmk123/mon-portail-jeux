import { Phase, } from "@aegis/shared";
import { definitionOf, isDigimon } from "../cards/cardData.js";
import { findBattleAreaPermanent, findInHand, playerAt } from "./digivolveState.js";
/**
 * Validate a dnaDigivolve intent against current authoritative state. Pure: mutates nothing.
 * Checks run in the API-CONTRACT order (seat/turn/phase -> open-decision -> legality),
 * rejecting with a stable reason on the first failure.
 */
export function validateDnaDigivolve(state, seat, intent, deps) {
    // 1. Game state gates.
    if (state.gameOver)
        return { ok: false, reason: "game-over" };
    if (state.pendingDecision !== undefined)
        return { ok: false, reason: "decision-pending" };
    if (state.turnSeat !== seat)
        return { ok: false, reason: "not-your-turn" };
    // §8-2 DNA digivolution is a Main phase turn-player action.
    if (state.phase !== Phase.Main)
        return { ok: false, reason: "wrong-phase" };
    const player = playerAt(state, seat);
    if (player === undefined)
        return { ok: false, reason: "no-such-player" };
    // 2. The resulting card must be in this seat's hand.
    const found = findInHand(player, intent.instanceId);
    if (found === undefined)
        return { ok: false, reason: "card-not-in-zone" };
    const definition = definitionOf(found.instance.cardId);
    if (!isDigimon(definition))
        return { ok: false, reason: "not-a-digimon" };
    // 3. §8-2-2: at least 2 distinct battle-area materials, each owned/controlled by this seat.
    const uniqueIds = [...new Set(intent.materialPermanentIds)];
    if (uniqueIds.length < 2)
        return { ok: false, reason: "invalid-evolution" };
    const materials = [];
    for (const id of uniqueIds) {
        const permanent = findBattleAreaPermanent(player, id);
        if (permanent === undefined)
            return { ok: false, reason: "no-such-permanent" };
        if (permanent.controllerSeat !== seat)
            return { ok: false, reason: "not-controller" };
        if (permanent.topCard === undefined)
            return { ok: false, reason: "no-such-permanent" };
        materials.push(permanent);
    }
    if (deps.materialsRestricted?.(state, materials, definition) === true) {
        return { ok: false, reason: "invalid-evolution" };
    }
    // Blast DNA can only be activated through the Counter procedure, never a Main-phase waiver.
    if (intent.useBlastDigivolve === true)
        return { ok: false, reason: "invalid-evolution" };
    // The declared Main action requires a printed DNA requirement matching every material.
    const materialDefs = deps.effectiveMaterialDefinitions?.(state, materials, definition) ??
        materials.map((m) => definitionOf(m.topCard.cardId));
    const printedCost = deps.matchingCost(definition, materialDefs);
    if (printedCost === undefined)
        return { ok: false, reason: "invalid-evolution" };
    const cost = deps.adjustedCost?.(state, materials, definition, printedCost) ?? printedCost;
    const potentialInteractive = deps.potentialInteractiveDnaDigivolveReduction?.(state, seat, materials, definition) ?? 0;
    if (deps.maxAffordable(state, seat) < Math.max(0, cost - potentialInteractive)) {
        return { ok: false, reason: "insufficient-memory" };
    }
    return { ok: true, instance: found.instance, definition, materials, cost };
}
/**
 * Apply a dnaDigivolve verb. Validates first (so it is safe to call directly), then delegates
 * the merge and cost payment to the injected `dnaDigivolveInto` primitive.
 */
export async function applyDnaDigivolve(state, seat, intent, deps) {
    const check = validateDnaDigivolve(state, seat, intent, deps);
    if (!check.ok)
        return check;
    const interactiveReduction = (await deps.activateInteractiveDnaDigivolveReduction?.(state, seat, check.materials, check.definition, intent.instanceId)) ?? 0;
    const finalCost = Math.max(0, check.cost - interactiveReduction);
    const result = await deps.dnaDigivolveInto(check.materials.map((m) => m.permanentId), intent.instanceId, { payCost: true, costOverride: finalCost, publicEntry: true });
    if (result === undefined) {
        // The primitive re-validates atomically at apply time (materials/cost may have shifted
        // since the synchronous check above); a race loses this way, not by throwing.
        return { ok: false, reason: "insufficient-memory" };
    }
    return {
        ok: true,
        outcome: { permanentId: result.permanentId, newCardId: intent.instanceId, cost: finalCost },
    };
}

import { CardKind, Phase, } from "@aegis/shared";
import { definitionOf } from "../cards/cardData.js";
import { linkEligible } from "../effects/mindLink.js";
import { linkCostOf } from "../effects/interpreter.js";
import { findBattleAreaPermanent, findInHand, playerAt } from "./digivolveState.js";
/**
 * Validate a linkCard intent against current authoritative state. Pure: mutates
 * nothing. Checks run in the API-CONTRACT order (seat/turn/phase -> open-decision
 * -> legality), rejecting with a stable reason on the first failure.
 */
export function validateLinkCard(state, seat, intent, deps) {
    // 1. Game state gates.
    if (state.gameOver)
        return { ok: false, reason: "game-over" };
    if (state.pendingDecision !== undefined)
        return { ok: false, reason: "decision-pending" };
    if (state.turnSeat !== seat)
        return { ok: false, reason: "not-your-turn" };
    // §6-5-1-4: linking is a Main phase turn-player action.
    if (state.phase !== Phase.Main)
        return { ok: false, reason: "wrong-phase" };
    const player = playerAt(state, seat);
    if (player === undefined)
        return { ok: false, reason: "no-such-player" };
    // 2. §6-5-1-4: the card to link is in this seat's hand, or is the top card of one of
    //    this seat's own battle-area permanents (its stack and link cards are trashed by the
    //    Link primitive when it leaves).
    const inHand = findInHand(player, intent.instanceId)?.instance;
    const sourcePermanent = inHand === undefined ? findBattleAreaTop(player, intent.instanceId) : undefined;
    const instance = inHand ?? sourcePermanent?.topCard;
    if (instance === undefined)
        return { ok: false, reason: "card-not-in-zone" };
    if (sourcePermanent !== undefined) {
        if (sourcePermanent.controllerSeat !== seat)
            return { ok: false, reason: "not-controller" };
        if (sourcePermanent.permanentId === intent.targetPermanentId)
            return { ok: false, reason: "illegal-target" };
        if (deps.canLeaveBattleArea?.(sourcePermanent.permanentId) === false) {
            return { ok: false, reason: "illegal-target" };
        }
    }
    const definition = definitionOf(instance.cardId);
    // Server-authoritative <Link> eligibility (KB Q4881): only a card carrying the
    // Link mechanic (a printed linkRequirement) may be linked.
    if (!linkEligible(definition))
        return { ok: false, reason: "not-linkable" };
    // 3. The target must be the actor's own battle-area Digimon (§10-1-1: "linked to
    //    a Digimon in the battle area").
    const permanent = findBattleAreaPermanent(player, intent.targetPermanentId);
    if (permanent === undefined)
        return { ok: false, reason: "no-such-permanent" };
    if (permanent.controllerSeat !== seat)
        return { ok: false, reason: "not-controller" };
    if (permanent.topCard === undefined)
        return { ok: false, reason: "no-such-permanent" };
    // 4. §10-1-3-1: the chosen Digimon must meet the link card's requirement.
    const hostDefinition = definitionOf(permanent.topCard.cardId);
    if (!hostDefinition.kinds.includes(CardKind.Digimon))
        return { ok: false, reason: "illegal-target" };
    if (!deps.linkRequirementSatisfied(permanent, instance)) {
        return { ok: false, reason: "link-requirement-unmet" };
    }
    // 5. §10-1-3-2: the printed link cost must be affordable.
    const cardTraits = [...(definition.types ?? []), ...(definition.forms ?? []), ...(definition.attributes ?? [])];
    const cost = linkCostOf(definition, -deps.linkCostReduction(intent.targetPermanentId, cardTraits));
    if (deps.maxAffordable(state, seat) < cost) {
        return { ok: false, reason: "insufficient-memory" };
    }
    return { ok: true, instance, sourcePermanent, definition, permanent, cost };
}
/** The actor's battle-area permanent whose top card is `instanceId`, if any. */
function findBattleAreaTop(player, instanceId) {
    return player.battleArea.find((permanent) => permanent.topCard?.instanceId === instanceId);
}
/**
 * Apply a linkCard verb. Validates first (so it is safe to call directly), then
 * pays the link cost (§10-1-3-2) and delegates the plug-in step (§10-1-3-3) to the
 * injected `link` primitive.
 */
export async function applyLinkCard(state, seat, intent, deps) {
    const check = validateLinkCard(state, seat, intent, deps);
    if (!check.ok)
        return check;
    const cardTraits = [
        ...(check.definition.types ?? []),
        ...(check.definition.forms ?? []),
        ...(check.definition.attributes ?? []),
    ];
    const reduction = await deps.resolveLinkCostReduction(intent.targetPermanentId, cardTraits);
    const cost = linkCostOf(check.definition, -reduction);
    if (cost > 0) {
        deps.payMemory(state, seat, cost);
    }
    const linked = await deps.link(intent.targetPermanentId, [intent.instanceId]);
    // §17-1-3-2-5: trim any link cards now beyond the recipient's limit (this verb never
    // gates the link itself on headroom — see the `ruleProcess` doc comment above).
    await deps.ruleProcess();
    return {
        ok: true,
        outcome: {
            permanentId: intent.targetPermanentId,
            linkedInstanceIds: linked.map((c) => c.instanceId),
            cost,
        },
    };
}

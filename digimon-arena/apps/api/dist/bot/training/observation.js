import { effectiveExactNames, getCardDefinition, } from "@aegis/shared";
/** Public engine projections, never reconstructed from printed card text. */
export const OBSERVED_STATUS_FIELDS = [
    "summoningSick",
    "cannotAttack",
    "cannotBlock",
    "cannotSuspend",
    "cannotDigivolve",
    "cannotUnsuspend",
    "cannotActivateWhenDigivolving",
    "immuneToOpponentDigimonEffects",
    "immuneToOpponentOptionEffects",
    "immuneToOpponentTamerEffects",
    "protectedFromDpReduction",
    "protectedFromDeDigivolve",
    "protectedFromEffectDeletion",
    "protectedFromEffectReturn",
    "attacksAtStartOfMainPhase",
    "burstDigivolvePendingTrash",
    "enteredByEffect",
    "placedByEffect",
];
function observedCard(card, readable) {
    const definition = readable ? getCardDefinition(card.cardId) : undefined;
    return {
        instanceId: card.instanceId,
        faceUp: card.faceUp,
        ...(definition === undefined
            ? {}
            : {
                cardId: definition.cardId,
                ...(card.ownerSeat === undefined ? {} : { ownerSeat: card.ownerSeat }),
                level: definition.level,
                playCost: definition.playCost,
                dp: definition.dp,
                colors: [...definition.colors],
                names: effectiveExactNames(definition),
                kinds: [...definition.kinds],
            }),
    };
}
/** Deliberate allowlist: no schema.toJSON(), deck order, or opponent hand traversal. */
export function trainingObservation(state, seat, request) {
    if (request !== undefined && request.seat !== seat)
        throw new Error("Cannot observe another player's private decision");
    const permanent = (value) => ({
        permanentId: value.permanentId,
        top: observedCard(value.topCard, value.topCard.faceUp || value.topCard.ownerSeat === seat),
        stack: Array.from(value.stack, (card) => observedCard(card, card.faceUp || card.ownerSeat === seat)),
        linked: Array.from(value.linked, (card) => observedCard(card, card.faceUp || card.ownerSeat === seat)),
        dp: value.currentDP,
        suspended: value.isSuspended,
        keywords: [...value.keywords],
        statuses: Object.fromEntries(OBSERVED_STATUS_FIELDS.map((key) => [key, value[key]])),
        securityAttack: value.securityAttack,
        inBreeding: value.inBreeding,
        enteredThisTurn: value.enterFieldTurnCount === state.turnCount,
        canAttackPlayer: value.canAttackPlayer,
        attackablePermanentIds: [...value.attackablePermanentIds],
        activatableEffectsJson: value.activatableEffectsJson,
    });
    return {
        schemaVersion: 4,
        history: { seenCardIds: [], knownCards: [], recent: [] },
        seat,
        turnSeat: state.turnSeat,
        turn: state.turnCount,
        phase: state.phase,
        memory: state.memory,
        players: Array.from(state.players, (player) => ({
            seat: player.seat,
            handCount: player.hand.length,
            deckCount: player.deck.length,
            eggDeckCount: player.eggDeck.length,
            securityCount: player.security.length,
            hand: player.seat === seat ? Array.from(player.hand, (card) => observedCard(card, true)) : [],
            trash: Array.from(player.trash, (card) => observedCard(card, true)),
            delay: Array.from(player.delayZone, (card) => observedCard(card, card.faceUp || card.ownerSeat === seat)),
            faceUpSecurity: Array.from(player.security)
                .filter((card) => card.faceUp)
                .map((card) => observedCard(card, true)),
            board: Array.from(player.battleArea, permanent),
            ...(player.breeding === undefined ? {} : { breeding: permanent(player.breeding) }),
        })),
        revealed: (request?.options?.visibleCards ?? []).map((card) => observedCard({ ...card, faceUp: true }, true)),
    };
}
/** The same visible information feeds joint-choice legality and policy features. */
export function selectionCards(observation) {
    const cards = new Map();
    const take = (card) => {
        cards.set(card.instanceId, card);
    };
    for (const player of observation.players) {
        for (const card of [...player.hand, ...player.trash, ...player.delay, ...player.faceUpSecurity])
            take(card);
        for (const permanent of [...player.board, ...(player.breeding === undefined ? [] : [player.breeding])]) {
            take(permanent.top);
            cards.set(permanent.top.instanceId, { ...permanent.top, dp: permanent.dp });
            for (const card of [...permanent.stack, ...permanent.linked])
                take(card);
            cards.set(permanent.permanentId, { ...permanent.top, dp: permanent.dp });
        }
    }
    for (const card of observation.revealed) {
        cards.set(card.instanceId, { ...card, ...cards.get(card.instanceId) });
    }
    return cards;
}

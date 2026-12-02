export const HISTORY_LIMIT = 64;
/** Consumes broadcast facts and already-filtered observations, never authoritative hidden zones. */
export function createObservationHistory() {
    const seen = new Set();
    const knownCards = new Map();
    function remember(card) {
        if (!card.cardId)
            return;
        seen.add(card.cardId);
        const ownerSeat = card.ownerSeat ?? knownCards.get(card.instanceId)?.ownerSeat;
        knownCards.set(card.instanceId, {
            instanceId: card.instanceId,
            cardId: card.cardId,
            ...(ownerSeat === undefined ? {} : { ownerSeat }),
        });
    }
    const recent = [];
    let turnSeat;
    function append(event) {
        for (const id of event.cardIds)
            seen.add(id);
        recent.push(event);
        if (recent.length > HISTORY_LIMIT)
            recent.shift();
    }
    return {
        observeEvent(event) {
            switch (event.kind) {
                case "matchStarted":
                    seen.clear();
                    knownCards.clear();
                    recent.length = 0;
                    turnSeat = event.firstSeat;
                    break;
                case "phaseChanged":
                    turnSeat = event.turnSeat;
                    append({ kind: `phaseChanged:${event.phase}`, seat: event.turnSeat, cardIds: [] });
                    break;
                case "cardPlayed":
                case "digivolved":
                case "hatched":
                case "movedFromBreeding":
                case "cardRevealed":
                    append({ kind: event.kind, seat: event.seat, cardIds: [event.cardId] });
                    break;
                case "securityRevealed":
                    append({ kind: event.kind, seat: event.seat, cardIds: [event.revealedCardId] });
                    break;
                case "attackDeclared":
                    append({
                        kind: event.kind,
                        seat: event.seat,
                        cardIds: [event.attackerCardId, ...(event.targetCardId ? [event.targetCardId] : [])],
                    });
                    break;
                case "memoryChanged":
                    append({
                        kind: event.kind,
                        cardIds: [],
                        ...(turnSeat === undefined ? {} : { seat: turnSeat, amount: event.to - event.from }),
                    });
                    break;
                case "securityRecovered":
                    append({ kind: event.kind, seat: event.seat, cardIds: [], amount: event.amount });
                    break;
                case "deckShuffled":
                    append({ kind: event.kind, seat: event.seat, cardIds: [] });
                    break;
            }
        },
        observe(observation) {
            turnSeat = observation.turnSeat;
            for (const player of observation.players) {
                const permanents = [...player.board, ...(player.breeding ? [player.breeding] : [])];
                const cards = [
                    ...player.hand,
                    ...player.trash,
                    ...player.delay,
                    ...player.faceUpSecurity,
                    ...permanents.flatMap((unit) => [unit.top, ...unit.stack, ...unit.linked]),
                ];
                for (const card of cards)
                    remember(card);
            }
            for (const card of observation.revealed)
                remember(card);
        },
        snapshot() {
            return {
                seenCardIds: [...seen].sort(),
                knownCards: [...knownCards.values()]
                    .sort((a, b) => a.instanceId.localeCompare(b.instanceId))
                    .map((card) => ({ ...card })),
                recent: recent.map((event) => ({ ...event, cardIds: [...event.cardIds] })),
            };
        },
    };
}

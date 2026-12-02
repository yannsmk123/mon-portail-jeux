import { drawsBeforeTurn } from "#shared/decks/goldfish/drawsBeforeTurn";
import { goldfishHitProbability } from "#shared/decks/goldfish/goldfishHitProbability";
export function goldfishTurnCurve({ deckSize, groups, goingFirst, mulligan, lastTurn }) {
    return Array.from({ length: lastTurn + 1 }, (_, turn) => goldfishHitProbability({ deckSize, groups, draws: drawsBeforeTurn({ turn, goingFirst }), mulligan }));
}
//# sourceMappingURL=goldfishTurnCurve.js.map
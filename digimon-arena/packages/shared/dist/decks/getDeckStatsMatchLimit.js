import { DeckStatsWindow } from "#shared/decks/DeckStatsWindow";
export function getDeckStatsMatchLimit(window) {
    return Object.values(DeckStatsWindow).find((entry) => entry.value === window)?.matchLimit;
}
//# sourceMappingURL=getDeckStatsMatchLimit.js.map
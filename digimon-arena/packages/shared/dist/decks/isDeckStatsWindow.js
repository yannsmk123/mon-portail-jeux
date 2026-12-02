import { DeckStatsWindow } from "#shared/decks/DeckStatsWindow";
export function isDeckStatsWindow(value) {
    return typeof value === "string" && Object.values(DeckStatsWindow).some((entry) => entry.value === value);
}
//# sourceMappingURL=isDeckStatsWindow.js.map
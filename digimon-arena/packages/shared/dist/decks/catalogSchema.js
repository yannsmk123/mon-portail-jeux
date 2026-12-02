import { getCardDefinition } from "../cards/registry.js";
import { CardColor } from "../schema/enums.js";
import { defineMetaDeck } from "./types.js";
const knownColors = new Set(Object.values(CardColor));
function catalogColor(color) {
    if (!knownColors.has(color))
        throw new Error(`Unknown deck color: ${color}`);
    return color;
}
function catalogEntries(entries) {
    return entries.map(({ cardId, qty }) => ({ cardId, count: qty }));
}
function entriesAreValid(entries) {
    return (Array.isArray(entries) &&
        entries.every((entry) => !!entry &&
            typeof entry === "object" &&
            typeof entry.cardId === "string" &&
            Number.isInteger(entry.qty) &&
            entry.qty > 0));
}
function assertCatalogDeck(value) {
    const deck = value;
    if (!deck ||
        typeof deck !== "object" ||
        typeof deck.id !== "string" ||
        typeof deck.name !== "string" ||
        typeof deck.archetype !== "string" ||
        typeof deck.collection !== "string" ||
        typeof deck.formatBlock !== "string" ||
        (deck.sourceType !== "community_tournament_deck" && deck.sourceType !== "product_recipe") ||
        !Array.isArray(deck.colors) ||
        !entriesAreValid(deck.mainDeck) ||
        !entriesAreValid(deck.eggDeck)) {
        throw new Error(`Invalid catalog deck: ${value?.id ?? "unknown"}`);
    }
    if (deck.sourceType === "community_tournament_deck" && !deck.tournament) {
        throw new Error(`Tournament result without event details: ${deck.id}`);
    }
    assertPlayableComposition(deck);
}
function assertPlayableComposition(deck) {
    const mainCount = deck.mainDeck.reduce((total, entry) => total + entry.qty, 0);
    const eggCount = deck.eggDeck.reduce((total, entry) => total + entry.qty, 0);
    const unknownCard = [...deck.mainDeck, ...deck.eggDeck].find((entry) => !getCardDefinition(entry.cardId));
    if (mainCount !== 50 || eggCount > 5 || unknownCard) {
        throw new Error(`Invalid deck composition: ${deck.id} (${mainCount} main, ${eggCount} egg, unknown ${unknownCard?.cardId ?? "none"})`);
    }
}
function catalogSource(deck) {
    if (!deck.tournament)
        return `Official recipe for ${deck.collection}.`;
    const event = deck.tournament;
    const where = event.location ? `, ${event.location}` : "";
    return `${event.player}, #${event.placement} at ${event.name} (${event.date}, ${event.region}${where}).`;
}
/** Reads one stored deck into the runtime recipe shape shared by the client and the bots. */
export function catalogDeck(value) {
    assertCatalogDeck(value);
    return defineMetaDeck({
        deckId: value.id,
        revision: value.revision,
        name: value.name,
        block: value.collection,
        anchorProduct: value.collection,
        archetype: value.archetype,
        colors: value.colors.map(catalogColor),
        source: catalogSource(value),
        sourceType: value.sourceType,
        sourceUrl: value.sourceUrl,
        category: value.sourceType === "product_recipe" ? "official-recipe" : "tournament-result",
        approximation: value.approximation,
        mainDeck: catalogEntries(value.mainDeck),
        eggDeck: catalogEntries(value.eggDeck),
    });
}
//# sourceMappingURL=catalogSchema.js.map
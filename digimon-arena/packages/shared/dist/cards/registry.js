import { cardData, cardList } from "./data/index.js";
import { tokenDefinitions, resolveTokenCardId, isTokenDefinition } from "./tokens.js";
export { resolveTokenCardId, isTokenDefinition, tokenDefinitions };
let extraDefinitions = new Map();
/**
 * Test seam: definitions consulted after the generated table and tokens, so tests can add
 * synthetic cards without mocking this module. Never set outside tests.
 */
export function setExtraCardDefinitions(definitions) {
    extraDefinitions = definitions;
}
/** Every card definition as an array (sorted by cardId in the generated data). */
export function allCards() {
    return [...cardList, ...tokenDefinitions, ...extraDefinitions.values()];
}
function lookupCard(cardId) {
    return cardData[cardId] ?? tokenDefinitions.find((t) => t.cardId === cardId) ?? extraDefinitions.get(cardId);
}
/**
 * CardDefinition lookup by card id. Both client (display) and server (rules) read
 * from the same generated table so they cannot disagree about static card facts.
 */
export function getCardDefinition(cardId) {
    return lookupCard(cardId);
}
/** Like getCardDefinition but throws when the id is unknown. */
export function requireCardDefinition(cardId) {
    const def = lookupCard(cardId);
    if (def === undefined) {
        throw new Error(`Unknown cardId: ${cardId}`);
    }
    return def;
}
/** True when a definition exists for the id. */
export function hasCardDefinition(cardId) {
    return lookupCard(cardId) !== undefined;
}
/** All known card ids. */
export function allCardIds() {
    return [...Object.keys(cardData), ...tokenDefinitions.map((t) => t.cardId), ...extraDefinitions.keys()].sort();
}
//# sourceMappingURL=registry.js.map
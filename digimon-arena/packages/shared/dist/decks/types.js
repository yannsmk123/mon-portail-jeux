export function expandDeckEntries(entries) {
    const cards = [];
    for (const { cardId, count } of entries) {
        for (let copy = 0; copy < count; copy += 1)
            cards.push(cardId);
    }
    return cards;
}
const frozenCards = (cards) => Object.freeze(cards);
export function defineMetaDeck(input) {
    const { revision, mainDeck, eggDeck, ...rest } = input;
    return Object.freeze({
        ...rest,
        colors: Object.freeze([...rest.colors]),
        deckVersion: `${rest.deckId}@${revision}`,
        decklist: Object.freeze({
            mainDeck: frozenCards(expandDeckEntries(mainDeck)),
            eggDeck: frozenCards(expandDeckEntries(eggDeck)),
        }),
    });
}
//# sourceMappingURL=types.js.map
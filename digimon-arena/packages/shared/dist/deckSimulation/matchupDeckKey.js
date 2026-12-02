export function matchupDeckKey({ mainDeck, eggDeck }) {
    return `${[...mainDeck].sort().join(",")}|${[...eggDeck].sort().join(",")}`;
}
//# sourceMappingURL=matchupDeckKey.js.map
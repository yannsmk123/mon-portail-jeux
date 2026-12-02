export function countDeckCards(cards) {
    const counts = new Map();
    for (const card of cards) {
        counts.set(card, (counts.get(card) ?? 0) + 1);
    }
    return counts;
}

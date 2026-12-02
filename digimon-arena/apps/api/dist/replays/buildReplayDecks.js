export function buildReplayDecks({ decks, sharedSeats, viewerSeat }) {
    return [0, 1].map((seat) => {
        const deck = decks.get(seat);
        if (!deck || (seat !== viewerSeat && !sharedSeats[seat])) {
            return null;
        }
        return structuredClone({
            deckName: deck.deckName,
            mainDeck: deck.mainDeck,
            eggDeck: deck.eggDeck,
            ...(deck.mainDeckArts ? { mainDeckArts: deck.mainDeckArts } : {}),
            ...(deck.eggDeckArts ? { eggDeckArts: deck.eggDeckArts } : {}),
        });
    });
}

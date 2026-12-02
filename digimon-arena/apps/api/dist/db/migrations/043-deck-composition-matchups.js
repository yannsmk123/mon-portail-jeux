export const deckCompositionMatchups = {
    id: "043-deck-composition-matchups",
    up: async (db) => {
        await db.query("CREATE INDEX account_deck_matches_composition ON account_deck_matches ((record->>'ownDeckSignature'))");
    },
};

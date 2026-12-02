export const slimDeckMatchLedger = {
    id: "049-slim-deck-match-ledger",
    up: async (db) => {
        await db.query("UPDATE account_deck_matches SET record = record - 'ownDeckKey' WHERE record->>'ownDeckKey' IS NOT NULL");
    },
};

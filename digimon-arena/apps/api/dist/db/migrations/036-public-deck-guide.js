export const publicDeckGuide = {
    id: "036-public-deck-guide",
    up: async (db) => {
        await db.query("ALTER TABLE public_decks ADD COLUMN IF NOT EXISTS guide text");
    },
};

export const savedDeckFormat = {
    id: "025-deck-format",
    up: "ALTER TABLE saved_decks ADD COLUMN IF NOT EXISTS format text NOT NULL DEFAULT 'standard'",
};

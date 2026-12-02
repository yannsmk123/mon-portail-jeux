export const tournamentBetaCards = {
    id: "060-tournament-beta-cards",
    up: "ALTER TABLE tournaments ADD COLUMN IF NOT EXISTS allow_beta_cards boolean NOT NULL DEFAULT false",
};

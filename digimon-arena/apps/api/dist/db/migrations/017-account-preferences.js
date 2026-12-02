export const accountPreferences = {
    id: "017-account-preferences",
    up: "ALTER TABLE accounts ADD COLUMN IF NOT EXISTS preferences jsonb NOT NULL DEFAULT '{}'::jsonb",
};

export const tournamentDiscordGuild = {
    id: "048-tournament-discord-guild",
    up: async (db) => {
        await db.query("ALTER TABLE tournament_discord_posts ADD COLUMN IF NOT EXISTS guild_id text");
    },
};

import { readDiscordUserIds } from "#api/tournaments/discord/readDiscordUserIds";
export async function readTournamentRoster(db, tournamentId) {
    const participants = await db.query("SELECT id, account_id, display_name FROM tournament_participants WHERE tournament_id=$1", [tournamentId]);
    const discordIds = await readDiscordUserIds(db, participants.rows.flatMap((row) => (row.account_id ? [String(row.account_id)] : [])));
    return new Map(participants.rows.map((row) => {
        const accountId = row.account_id ? String(row.account_id) : null;
        const discordUserId = accountId ? discordIds.get(accountId) : undefined;
        return [String(row.id), { accountId, name: row.display_name, ...(discordUserId ? { discordUserId } : {}) }];
    }));
}

export async function getTournamentDiscordUrl({ db, tournamentId, guildId }) {
    const row = (await db.query("SELECT guild_id,channel_id,thread_id FROM tournament_discord_posts WHERE tournament_id=$1", [tournamentId])).rows[0];
    const serverId = row?.guild_id ?? guildId;
    const channelId = row?.channel_id ?? row?.thread_id;
    if (!serverId || !channelId || !/^\d{17,20}$/.test(serverId) || !/^\d{17,20}$/.test(channelId)) {
        return null;
    }
    return `https://discord.com/channels/${serverId}/${channelId}`;
}

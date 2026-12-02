import { chunkDiscordLines } from "#api/tournaments/discord/chunkDiscordLines";
import { formatDiscordPlayer } from "#api/tournaments/discord/formatDiscordPlayer";
export function formatTournamentRound({ title, link, pairings }) {
    const lines = pairings.map(({ table, players }) => {
        const [first, second] = players.map(formatDiscordPlayer);
        return second ? `Table ${table}: ${first} vs ${second}` : `Table ${table}: ${first} has a bye`;
    });
    return chunkDiscordLines([`## ${title}`, ...lines, `Play your match: <${link}>`]);
}

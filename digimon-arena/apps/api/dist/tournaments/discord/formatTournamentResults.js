import { chunkDiscordLines } from "#api/tournaments/discord/chunkDiscordLines";
import { formatDiscordPlayer } from "#api/tournaments/discord/formatDiscordPlayer";
import { TournamentDiscordRole } from "#api/tournaments/discord/TournamentDiscordRole";
const LABELS = {
    [TournamentDiscordRole.CHAMPION.value]: "Champion",
    [TournamentDiscordRole.TOP_FOUR.value]: "Top 4",
    [TournamentDiscordRole.TOP_EIGHT.value]: "Top 8",
};
export function formatTournamentResults({ name, link, placements }) {
    const lines = Object.entries(LABELS).flatMap(([role, label]) => {
        const players = placements.filter((placement) => placement.role === role);
        return players.length
            ? [`**${label}:** ${players.map(({ player }) => formatDiscordPlayer(player)).join(", ")}`]
            : [];
    });
    return chunkDiscordLines([`## ${name} has finished`, ...lines, `Final standings: <${link}>`]);
}

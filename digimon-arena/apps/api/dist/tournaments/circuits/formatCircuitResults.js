import { chunkDiscordLines } from "#api/tournaments/discord/chunkDiscordLines";
import { formatDiscordPlayer } from "#api/tournaments/discord/formatDiscordPlayer";
const PODIUM_SIZE = 8;
export function formatCircuitResults({ name, link, standings }) {
    const lines = standings
        .filter((standing) => standing.position <= PODIUM_SIZE)
        .map((standing) => `${standing.position}. ${formatDiscordPlayer({ name: standing.displayName })} — ${standing.points} pts`);
    return chunkDiscordLines([`## ${name} circuit has finished`, ...lines, `Final leaderboard: <${link}>`]);
}

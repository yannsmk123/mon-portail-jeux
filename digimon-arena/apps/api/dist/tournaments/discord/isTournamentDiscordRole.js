import { TournamentDiscordRole } from "#api/tournaments/discord/TournamentDiscordRole";
export function isTournamentDiscordRole(value) {
    return Object.values(TournamentDiscordRole).some((role) => role.value === value);
}

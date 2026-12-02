import { TournamentDiscordRole } from "#api/tournaments/discord/TournamentDiscordRole";
export function getDesiredDiscordRoles({ roles, isActiveParticipant, placements }) {
    const desired = [];
    if (isActiveParticipant && roles[TournamentDiscordRole.PARTICIPANT.value]) {
        desired.push(TournamentDiscordRole.PARTICIPANT.value);
    }
    const best = Object.values(TournamentDiscordRole)
        .filter((role) => role.placementRank !== null && placements.includes(role.value) && roles[role.value])
        .sort((left, right) => (left.placementRank ?? 0) - (right.placementRank ?? 0))[0];
    if (best) {
        desired.push(best.value);
    }
    return desired.sort();
}

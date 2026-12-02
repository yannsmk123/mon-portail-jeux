import { TournamentSpectatorPolicy } from "@aegis/shared/tournaments/TournamentSpectatorPolicy";
export async function canSpectateTournament({ tournament, account, spectators }) {
    const membership = { tournamentId: tournament.id, accountId: account.id };
    if (await spectators.isActiveParticipant(membership)) {
        return false;
    }
    if (account.isAdmin || tournament.createdBy === account.id) {
        return true;
    }
    if (tournament.spectatorPolicy === TournamentSpectatorPolicy.SIGNED_IN.value) {
        return true;
    }
    if (tournament.spectatorPolicy === TournamentSpectatorPolicy.ALLOWLIST.value) {
        return spectators.isListed(membership);
    }
    return false;
}

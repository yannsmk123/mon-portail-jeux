import { openEliminationEvent } from "#api/tournaments/lifecycle/openEliminationEvent";
export async function startTournament({ tournamentId, accounts, participants, bots, elimination, swiss, now = Date.now(), }) {
    const tournament = await accounts.tournament(tournamentId);
    if (!tournament) {
        return { kind: "not_found" };
    }
    if (tournament.structure === "single_elimination") {
        return {
            kind: "elimination",
            opened: await openEliminationEvent({ tournamentId, participants, bots, elimination, now }),
        };
    }
    const closed = await participants.closeCheckIn({ tournamentId, now });
    if (!closed.ok) {
        return { kind: "swiss_check_in_failed", reason: closed.reason };
    }
    return { kind: "swiss", participants: closed.value, program: await swiss.startTournamentProgram(tournamentId, now) };
}

import { isTournamentCancellationReason } from "@aegis/shared/tournaments/isTournamentCancellationReason";
export async function getTournamentCancellationReason({ db, tournamentId, }) {
    const row = (await db.query(`SELECT reason_code FROM tournament_events
       WHERE tournament_id=$1 AND command='cancel_tournament'
       ORDER BY sequence DESC LIMIT 1`, [tournamentId])).rows[0];
    return isTournamentCancellationReason(row?.reason_code) ? row.reason_code : null;
}

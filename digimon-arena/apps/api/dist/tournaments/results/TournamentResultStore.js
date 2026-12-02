import { logError } from "#api/logger";
import { buildTournamentResultExport } from "#api/tournaments/results/buildTournamentResultExport";
import { saveTournamentResultExport } from "#api/tournaments/results/saveTournamentResultExport";
const TOURNAMENTS_PER_SWEEP = 20;
export class TournamentResultStore {
    constructor(accounts) {
        this.accounts = accounts;
    }
    async findExport(tournamentId) {
        await this.accounts.ensureReady();
        const row = (await this.accounts.pool.query(`SELECT t.created_by, e.payload FROM tournaments t
         LEFT JOIN tournament_result_exports e ON e.tournament_id = t.id
         WHERE t.id=$1`, [tournamentId])).rows[0];
        if (!row) {
            return { kind: "not_found" };
        }
        const payload = typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload;
        return { kind: "found", organizerId: String(row.created_by), payload };
    }
    async sweepFinishedTournaments({ standings, now }) {
        await this.accounts.ensureReady();
        const candidates = (await this.accounts.pool.query(`SELECT t.id FROM tournaments t
         LEFT JOIN tournament_result_exports e ON e.tournament_id = t.id
         WHERE t.status='finished' AND e.tournament_id IS NULL
         ORDER BY t.id LIMIT ${TOURNAMENTS_PER_SWEEP}`)).rows;
        let written = 0;
        for (const candidate of candidates) {
            const tournamentId = String(candidate.id);
            try {
                written += await this.runTransaction(async (db) => {
                    const results = await buildTournamentResultExport({ db, tournamentId, standings, now });
                    if (!results) {
                        return 0;
                    }
                    return saveTournamentResultExport({ db, results });
                });
            }
            catch (error) {
                logError(`[tournaments] results for tournament ${tournamentId} failed`, error);
            }
        }
        return written;
    }
    async runTransaction(work) {
        const db = await this.accounts.pool.connect();
        try {
            await db.query("BEGIN");
            const result = await work(db);
            await db.query("COMMIT");
            return result;
        }
        catch (error) {
            await db.query("ROLLBACK");
            throw error;
        }
        finally {
            db.release();
        }
    }
}

import { CLOSED_FEEDBACK_STATUSES } from "@aegis/shared/feedback/FeedbackStatus";
import { TournamentCategory } from "@aegis/shared/tournaments/TournamentCategory";
import { isTournamentDeletable } from "#api/tournaments/lifecycle/isTournamentDeletable";
const KIND = "official_tournament";
const OPEN_STATUS = `status NOT IN (${CLOSED_FEEDBACK_STATUSES.map((status) => `'${status}'`).join(", ")})`;
export class OfficialTournamentRequestStore {
    constructor(accounts) {
        this.accounts = accounts;
    }
    async organizerOf(tournamentId) {
        await this.accounts.ensureReady();
        const { rows } = await this.accounts.pool.query("SELECT created_by FROM tournaments WHERE id=$1", [tournamentId]);
        return rows[0]?.created_by;
    }
    async latest(tournamentId) {
        await this.accounts.ensureReady();
        return this.readLatest(this.accounts.pool, tournamentId);
    }
    async submit({ tournamentId, accountId, reporterName, message, at = Date.now(), }) {
        return this.transaction(async (client) => {
            const { rows } = await client.query("SELECT name, created_by, status, category FROM tournaments WHERE id=$1 FOR UPDATE", [tournamentId]);
            const tournament = rows[0];
            if (!tournament)
                return { error: "tournament_not_found" };
            if (tournament.created_by !== accountId)
                return { error: "not_organizer" };
            if (!isTournamentDeletable(tournament.status))
                return { error: "tournament_already_started" };
            if (tournament.category === TournamentCategory.OFFICIAL.value)
                return { error: "already_official" };
            const pending = await this.readLatest(client, tournamentId, OPEN_STATUS);
            if (pending)
                return { error: "request_pending" };
            const report = {
                reporterName,
                kind: KIND,
                summary: `Official status request: ${tournament.name}`,
                description: message ?? "",
                cardIds: [],
                tournamentId,
            };
            await client.query("INSERT INTO feedback_reports (reporter_account_id, report, created_at, github_status) VALUES ($1,$2,$3,'disabled')", [accountId, JSON.stringify(report), at]);
            return (await this.readLatest(client, tournamentId));
        });
    }
    async cancel(tournamentId, accountId) {
        await this.accounts.ensureReady();
        const { rowCount } = await this.accounts.pool.query(`DELETE FROM feedback_reports
       WHERE reporter_account_id=$1 AND report->>'kind'=$2 AND report->>'tournamentId'=$3 AND ${OPEN_STATUS}`, [accountId, KIND, tournamentId]);
        return (rowCount ?? 0) > 0;
    }
    async readLatest(db, tournamentId, condition = "true") {
        const { rows } = await db.query(`SELECT id, status, report, final_reply, created_at FROM feedback_reports
       WHERE report->>'kind'=$1 AND report->>'tournamentId'=$2 AND ${condition}
       ORDER BY id DESC LIMIT 1`, [KIND, tournamentId]);
        const row = rows[0];
        if (!row)
            return null;
        const report = typeof row.report === "string" ? JSON.parse(row.report) : row.report;
        return {
            id: row.id,
            status: row.status,
            message: report.description || null,
            finalReply: row.final_reply,
            createdAt: Number(row.created_at),
        };
    }
    async transaction(work) {
        await this.accounts.ensureReady();
        const client = await this.accounts.pool.connect();
        try {
            await client.query("BEGIN");
            const result = await work(client);
            await client.query("COMMIT");
            return result;
        }
        catch (error) {
            await client.query("ROLLBACK");
            throw error;
        }
        finally {
            client.release();
        }
    }
}

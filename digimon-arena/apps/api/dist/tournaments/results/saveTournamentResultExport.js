export async function saveTournamentResultExport({ db, results }) {
    const inserted = await db.query("INSERT INTO tournament_result_exports (tournament_id, schema_version, payload, created_at) VALUES ($1,$2,$3,$4) ON CONFLICT DO NOTHING", [results.event.id, results.schemaVersion, JSON.stringify(results), results.exportedAt]);
    return inserted.rowCount ?? 0;
}

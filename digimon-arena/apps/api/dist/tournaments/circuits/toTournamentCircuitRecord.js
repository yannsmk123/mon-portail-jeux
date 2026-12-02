export function toTournamentCircuitRecord(row) {
    return {
        id: String(row.id),
        name: row.name,
        description: row.description,
        status: row.status,
        startsAt: Number(row.starts_at),
        endsAt: Number(row.ends_at),
        timeZone: row.time_zone,
        schedule: {
            cadence: row.cadence,
            slots: parseJson(row.slots),
        },
        leadTimeMs: Number(row.lead_time_ms),
        checkInWindowMs: Number(row.check_in_window_ms),
        template: parseJson(row.template),
        pointsTable: parseJson(row.points_table),
        participationPoints: Number(row.participation_points),
        createdBy: String(row.created_by),
        finalizedAt: row.finalized_at === null ? null : Number(row.finalized_at),
    };
}
function parseJson(value) {
    return typeof value === "string" ? JSON.parse(value) : value;
}

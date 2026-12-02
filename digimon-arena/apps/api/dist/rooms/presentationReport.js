/** Keep client diagnostics bounded and copy only the fields the log understands. */
export function parsePresentationReport(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload))
        return;
    const value = payload;
    const shortText = (field) => typeof field === "string" && /^[\w./:-]{1,160}$/.test(field);
    const number = (field) => typeof field === "number" && Number.isFinite(field) && field >= 0;
    if (!shortText(value.stepId) ||
        !shortText(value.track) ||
        !["queued", "started", "shown", "finished", "dropped"].includes(value.phase) ||
        !["live", "drain", "replay"].includes(value.mode) ||
        !number(value.clientTimestamp) ||
        !number(value.pendingCount) ||
        value.pendingCount > 10000 ||
        !Number.isInteger(value.pendingCount) ||
        typeof value.cancelled !== "boolean" ||
        typeof value.skipping !== "boolean" ||
        typeof value.failed !== "boolean" ||
        (value.batchId !== undefined && !shortText(value.batchId)) ||
        (value.sourceCardId !== undefined && !shortText(value.sourceCardId)) ||
        (value.timing !== undefined && !(typeof value.timing === "string" && /^[\w ./:-]{1,160}$/.test(value.timing))) ||
        (value.side !== undefined && !["you", "opp"].includes(value.side)) ||
        (value.stateVersion !== undefined && (!number(value.stateVersion) || !Number.isInteger(value.stateVersion))) ||
        (value.durationMs !== undefined && (!number(value.durationMs) || value.durationMs > 3_600_000)))
        return;
    return {
        phase: value.phase,
        stepId: value.stepId,
        track: value.track,
        clientTimestamp: value.clientTimestamp,
        pendingCount: value.pendingCount,
        mode: value.mode,
        cancelled: value.cancelled,
        skipping: value.skipping,
        failed: value.failed,
        ...(value.batchId !== undefined ? { batchId: value.batchId } : {}),
        ...(value.sourceCardId !== undefined ? { sourceCardId: value.sourceCardId } : {}),
        ...(value.timing !== undefined ? { timing: value.timing } : {}),
        ...(value.side !== undefined ? { side: value.side } : {}),
        ...(value.stateVersion !== undefined ? { stateVersion: value.stateVersion } : {}),
        ...(value.durationMs !== undefined ? { durationMs: value.durationMs } : {}),
    };
}

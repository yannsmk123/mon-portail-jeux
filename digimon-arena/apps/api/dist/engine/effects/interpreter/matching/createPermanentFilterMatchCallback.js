import { createPermanentFilterMatch } from "#api/engine/effects/interpreter/matching/createPermanentFilterMatch";
export function createPermanentFilterMatchCallback(payload) {
    const params = payload;
    if (params === null ||
        typeof params !== "object" ||
        params.ctx === null ||
        typeof params.ctx !== "object" ||
        (params.filter !== undefined && (params.filter === null || typeof params.filter !== "object")) ||
        (params.sourceKinds !== undefined && !Array.isArray(params.sourceKinds))) {
        throw new Error("Invalid permanent filter match payload");
    }
    return createPermanentFilterMatch(params);
}

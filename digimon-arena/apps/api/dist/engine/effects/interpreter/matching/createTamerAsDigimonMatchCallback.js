import { createTamerAsDigimonMatch } from "#api/engine/effects/interpreter/matching/createTamerAsDigimonMatch";
export function createTamerAsDigimonMatchCallback(payload) {
    const params = payload;
    if (params === null ||
        typeof params !== "object" ||
        params.ctx === null ||
        typeof params.ctx !== "object" ||
        params.filter === null ||
        typeof params.filter !== "object" ||
        !Array.isArray(params.sourceKinds) ||
        (params.present !== undefined && !(params.present instanceof Set))) {
        throw new Error("Invalid Tamer-as-Digimon match payload");
    }
    return createTamerAsDigimonMatch(params);
}

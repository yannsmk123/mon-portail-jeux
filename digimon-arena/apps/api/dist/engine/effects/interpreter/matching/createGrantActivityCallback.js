import { createPermanentFilterMatchCallback } from "#api/engine/effects/interpreter/matching/createPermanentFilterMatchCallback";
export function createGrantActivityCallback(payload) {
    const permanentId = payload?.permanentId;
    if (typeof permanentId !== "string") {
        throw new Error("Invalid grant activity payload");
    }
    const matches = createPermanentFilterMatchCallback(payload);
    return () => matches(permanentId);
}

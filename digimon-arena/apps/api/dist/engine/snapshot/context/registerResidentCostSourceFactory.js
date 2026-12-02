import { buildResidentCostSourceActive } from "#api/engine/gameEngine/timing/buildResidentCostSourceActive";
import { EngineRuntimeCallbackKind } from "#api/engine/snapshot/context/EngineRuntimeCallbackKind";
export function registerResidentCostSourceFactory({ engine }) {
    engine.runtimeCallbacks.registerFactory({
        key: EngineRuntimeCallbackKind.RESIDENT_COST_SOURCE_ACTIVE.value,
        create: (payload) => {
            if (!isPayload(payload)) {
                throw new Error("Invalid resident cost source payload");
            }
            return buildResidentCostSourceActive({ engine, payload });
        },
    });
}
function isPayload(value) {
    if (value === null || typeof value !== "object") {
        return false;
    }
    const payload = value;
    return (payload.effect !== null &&
        typeof payload.effect === "object" &&
        typeof payload.effect.canActivate === "function" &&
        payload.ctx !== null &&
        typeof payload.ctx === "object");
}

import { LeaveReplacementCallbackField } from "#api/engine/effects/interpreter/replacements/LeaveReplacementCallbackField";
import { createLeaveReplacementInstall } from "#api/engine/effects/interpreter/replacements/createLeaveReplacementInstall";
export function createLeaveReplacementCallback(payload) {
    if (payload === null || typeof payload !== "object") {
        throw new Error("Invalid leave replacement callback payload");
    }
    const { params, field } = payload;
    if (params === null ||
        typeof params !== "object" ||
        params.ctx === null ||
        typeof params.ctx !== "object" ||
        params.action?.kind !== "Replacement" ||
        (params.mode !== "prevent" && params.mode !== "instead") ||
        typeof params.event !== "string" ||
        params.replacementBudget === null ||
        typeof params.replacementBudget !== "object" ||
        !Object.values(LeaveReplacementCallbackField).some((entry) => entry.value === field)) {
        throw new Error("Invalid leave replacement callback payload");
    }
    const install = createLeaveReplacementInstall(params);
    const callback = install[field];
    if (typeof callback !== "function") {
        throw new Error("Leave replacement callback is absent from its installation");
    }
    return callback;
}

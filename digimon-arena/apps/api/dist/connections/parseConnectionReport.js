const MAX_OFFLINE_MS = 60 * 60 * 1000;
const MAX_ATTEMPTS = 1000;
function isIntegerInRange({ value, min, max }) {
    return typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
}
export function parseConnectionReport(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
        return undefined;
    }
    const { closeCode, offlineMs, attempts, hiddenAtDrop, onlineAtDrop } = payload;
    if (!isIntegerInRange({ value: closeCode, min: 1000, max: 4999 }) ||
        !isIntegerInRange({ value: offlineMs, min: 0, max: MAX_OFFLINE_MS }) ||
        !isIntegerInRange({ value: attempts, min: 0, max: MAX_ATTEMPTS }) ||
        typeof hiddenAtDrop !== "boolean" ||
        typeof onlineAtDrop !== "boolean") {
        return undefined;
    }
    return {
        closeCode: closeCode,
        offlineMs: offlineMs,
        attempts: attempts,
        hiddenAtDrop,
        onlineAtDrop,
    };
}

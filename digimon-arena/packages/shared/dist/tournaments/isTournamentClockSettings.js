export function isTournamentClockSettings(value) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return false;
    }
    const settings = value;
    return (isDuration(settings.roundMinutes) &&
        isDuration(settings.eliminationMinutes) &&
        (settings.finalMinutes === null || isDuration(settings.finalMinutes)) &&
        typeof settings.overtimeMinutes === "number" &&
        Number.isInteger(settings.overtimeMinutes) &&
        settings.overtimeMinutes >= 0 &&
        settings.overtimeMinutes <= 60);
}
function isDuration(value) {
    return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 240;
}
//# sourceMappingURL=isTournamentClockSettings.js.map
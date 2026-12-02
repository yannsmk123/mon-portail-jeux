import { log } from "../../logger.js";
let sink;
export function setTournamentLogSink(next) {
    sink = next;
}
export function logTournamentEvent(fields) {
    sink?.(fields);
    const line = { channel: "tournament" };
    for (const [key, value] of Object.entries(fields)) {
        if (value !== undefined && value !== null)
            line[key] = value;
    }
    log(JSON.stringify(line));
}

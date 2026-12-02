import { join } from "node:path";
export function matchReplayLogDirectory(logDirectory) {
    return join(logDirectory, "replays");
}

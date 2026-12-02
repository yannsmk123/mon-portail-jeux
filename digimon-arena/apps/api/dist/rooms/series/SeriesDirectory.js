import { LocalPresence } from "colyseus";
/** A forgotten series is never resumed, so its record only has to outlive the gap between games. */
const RECORD_TTL_SECONDS = 2 * 60 * 60;
/**
 * Series records kept in the slot's presence, which is Redis in a cluster and process memory
 * otherwise. Slots never share presence, so a series always continues in the slot it began in.
 */
export function createSeriesDirectory(presence, keyPrefix = "") {
    const keyOf = (id) => `${keyPrefix}series:${id}`;
    return {
        save: async (record) => {
            await presence.setex(keyOf(record.id), JSON.stringify(record), RECORD_TTL_SECONDS);
        },
        load: async (id) => {
            const stored = await presence.get(keyOf(id));
            return typeof stored === "string" ? JSON.parse(stored) : undefined;
        },
        remove: async (id) => {
            await presence.del(keyOf(id));
        },
    };
}
let directory = createSeriesDirectory(new LocalPresence());
/** Point every room at the slot's shared presence (called once, at boot). */
export function setSeriesDirectory(next) {
    directory = next;
}
export function seriesDirectory() {
    return directory;
}

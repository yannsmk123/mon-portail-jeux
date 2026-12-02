import { LocalPresence } from "colyseus";
import { createActiveMatchDirectory } from "#api/rooms/activeMatch/createActiveMatchDirectory";
export const activeMatchRuntime = {
    directory: createActiveMatchDirectory({ presence: new LocalPresence() }),
};

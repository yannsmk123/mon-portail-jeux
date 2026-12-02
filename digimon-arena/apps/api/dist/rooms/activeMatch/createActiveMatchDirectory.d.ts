import type { Presence } from "colyseus";
import type { ActiveMatchDirectory } from "#api/rooms/activeMatch/ActiveMatchDirectory";
type Params = {
    presence: Presence;
    keyPrefix?: string;
};
export declare function createActiveMatchDirectory({ presence, keyPrefix }: Params): ActiveMatchDirectory;
export {};
//# sourceMappingURL=createActiveMatchDirectory.d.ts.map
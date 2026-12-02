import type { Presence } from "colyseus";
/**
 * Where a private room's join code is resolved to its Colyseus room id.
 *
 * The code is typed by a person into a client that may reach any process in the slot, while the
 * room lives on exactly one of them, so the mapping cannot be a local Map once there is more than
 * one process.
 */
export interface RoomCodeDirectory {
    claim(code: string, roomId: string): void;
    resolve(code: string): Promise<string | undefined>;
    /** Forgets the code only while it still points at `roomId`, so a successor room keeps its claim. */
    release(code: string, roomId: string): void;
}
/** Single-process directory: the room and the lookup are always in the same memory. */
export declare function createLocalRoomCodeDirectory(): RoomCodeDirectory;
/**
 * Cluster directory backed by the shared presence.
 *
 * Writes are fire-and-forget on purpose: `claim` runs inside the room's constructor and `release`
 * inside its disposal, neither of which can await. A lost write costs one unreachable code, not a
 * corrupted match — and a stale entry resolves to a room the matchmaker then reports as gone.
 */
export declare function createSharedRoomCodeDirectory(presence: Presence, keyPrefix: string): RoomCodeDirectory;
//# sourceMappingURL=roomCodes.d.ts.map
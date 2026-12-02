import { type Presence, type matchMaker } from "colyseus";
import { type RoomCodeDirectory } from "./roomCodes.js";
export interface ClusterRuntime {
    clustered: boolean;
    publicAddress: string | undefined;
    presence: Presence;
    /** Namespace for this slot's keys in `presence`. */
    keyPrefix: string;
    driver: matchMaker.MatchMakerDriver;
    roomCodes: RoomCodeDirectory;
    /** Tell the slot's other processes that the drain state changed. */
    broadcastAcceptingNewRooms: (accepting: boolean) => void;
    /** Run `apply` whenever another process of this slot changes the drain state. */
    onAcceptingNewRoomsChanged: (apply: (accepting: boolean) => void) => void;
    shutdown: () => Promise<void>;
}
/**
 * Build the matchmaking backbone this process runs on.
 *
 * With no `AEGIS_REDIS_URL` this is exactly what Colyseus does by itself — local presence, local
 * driver, no public address — so single-process deployments, development and the test suite are
 * unaffected. With one, every process of the slot shares a Redis namespace and the matchmaker can
 * place a room on any of them.
 */
export declare function createClusterRuntime(env?: NodeJS.ProcessEnv): ClusterRuntime;
//# sourceMappingURL=runtime.d.ts.map
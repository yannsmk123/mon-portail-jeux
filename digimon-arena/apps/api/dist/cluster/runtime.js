import { LocalPresence, LocalDriver } from "colyseus";
import { RedisPresence } from "@colyseus/redis-presence";
import { RedisDriver } from "@colyseus/redis-driver";
import { readClusterConfig } from "./config.js";
import { createLocalRoomCodeDirectory, createSharedRoomCodeDirectory } from "./roomCodes.js";
import { log } from "../logger.js";
/**
 * Build the matchmaking backbone this process runs on.
 *
 * With no `AEGIS_REDIS_URL` this is exactly what Colyseus does by itself — local presence, local
 * driver, no public address — so single-process deployments, development and the test suite are
 * unaffected. With one, every process of the slot shares a Redis namespace and the matchmaker can
 * place a room on any of them.
 */
export function createClusterRuntime(env = process.env) {
    const config = readClusterConfig(env);
    if (config.redisUrl === undefined) {
        return {
            clustered: false,
            publicAddress: undefined,
            presence: new LocalPresence(),
            keyPrefix: config.keyPrefix,
            driver: new LocalDriver(),
            roomCodes: createLocalRoomCodeDirectory(),
            broadcastAcceptingNewRooms: () => { },
            onAcceptingNewRoomsChanged: () => { },
            shutdown: () => Promise.resolve(),
        };
    }
    const presence = new RedisPresence(config.redisUrl);
    const driver = new RedisDriver(config.redisUrl);
    const drainTopic = `${config.keyPrefix}accepting-new-rooms`;
    log(`[cluster] ${JSON.stringify({ publicAddress: config.publicAddress, keyPrefix: config.keyPrefix })}`);
    return {
        clustered: true,
        publicAddress: config.publicAddress,
        presence,
        keyPrefix: config.keyPrefix,
        driver,
        roomCodes: createSharedRoomCodeDirectory(presence, config.keyPrefix),
        broadcastAcceptingNewRooms: (accepting) => presence.publish(drainTopic, accepting ? "1" : "0"),
        onAcceptingNewRoomsChanged: (apply) => {
            void presence.subscribe(drainTopic, (value) => apply(value === "1"));
        },
        shutdown: async () => {
            await driver.shutdown();
            await presence.shutdown();
        },
    };
}

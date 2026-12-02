/**
 * How this process participates in a multi-process deployment.
 *
 * Single-process is the default and stays byte-identical to the previous behaviour: no Redis, the
 * in-memory presence and driver Colyseus ships with, and no public address. Cluster mode turns on
 * only when `AEGIS_REDIS_URL` is set, which is what makes this safe to merge ahead of the
 * infrastructure that uses it.
 */
export interface ClusterConfig {
    /** Redis connection string shared by every process of one deployment slot. */
    redisUrl: string | undefined;
    /**
     * Key namespace for this slot's matchmaking state.
     *
     * Slots must not see each other's rooms: a draining slot keeps serving its own matches while the
     * active slot takes new ones, which is exactly the isolation a shared driver would destroy.
     */
    keyPrefix: string;
    /**
     * Where clients reach THIS process, as `host/path` with no scheme.
     *
     * Colyseus returns it with the seat reservation and the client SDK connects there, so the edge
     * proxy has to route the path to this process and nowhere else. Undefined in single-process
     * mode, where every address is the same address.
     */
    publicAddress: string | undefined;
}
export declare function readClusterConfig(env: NodeJS.ProcessEnv): ClusterConfig;
//# sourceMappingURL=config.d.ts.map
import type { IncomingMessage } from "node:http";
import { Server, type ServerOptions } from "colyseus";
import type { DeploymentRuntime } from "./runtime.js";
import { type RateLimiter, type TokenBucketOptions } from "../http/rateLimit.js";
/**
 * Every room creation and join starts with a matchmaking request, so metering them per address caps
 * how fast one caller can open rooms. The burst leaves room for players who share an address, such
 * as a store event behind one router.
 */
export declare const MATCHMAKING_RATE_LIMIT: TokenBucketOptions;
export type DeploymentServerOptions = ServerOptions & {
    /** Proxies in front of this process, counted the way Express counts `trust proxy` hops. */
    trustedProxyHops?: number;
    matchmakingLimiter?: RateLimiter;
};
/**
 * Colyseus installs matchmaking directly on the raw HTTP server and deliberately
 * bypasses pre-existing Express listeners. The deployment gate therefore belongs
 * at this framework seam rather than only in Express middleware.
 */
export declare class DeploymentServer extends Server {
    private readonly deploymentRuntime;
    private readonly trustedProxyHops;
    private readonly allowMatchmaking;
    constructor(deploymentRuntime: DeploymentRuntime, { trustedProxyHops, matchmakingLimiter, ...options }: DeploymentServerOptions);
    listen(port: number | string, hostname?: string, backlog?: number, listeningListener?: Function): Promise<unknown>;
    private gateMatchmaking;
    private rejectWhileDraining;
    private rejectWhenRateLimited;
}
/**
 * The caller's address, read the way Express reads it with `trust proxy` set to a hop count: each
 * trusted proxy appended the address it received the request from, so the client is that many
 * entries in from the socket's side of the chain.
 */
export declare function clientAddress(request: IncomingMessage, trustedProxyHops: number): string;
//# sourceMappingURL=DeploymentServer.d.ts.map
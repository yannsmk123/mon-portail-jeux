import type { Express } from "express";
export type DeploymentSlot = "blue" | "red" | "green" | "legacy" | `g-${string}`;
export interface DeploymentRuntimeOptions {
    slot: DeploymentSlot;
    revision: string;
    adminToken: string;
    activeRooms: () => number;
    connectedClients: () => number;
    readiness: () => Promise<boolean>;
    acceptingNewRooms?: boolean;
    canAcceptNewRooms?: () => boolean;
    /**
     * Propagates drain/activate to the slot's other processes.
     *
     * A drain is a statement about the slot, but the admin call lands on whichever process the
     * proxy picked, so without this only that one process would stop accepting rooms while its
     * siblings kept taking new matches into a slot that is being retired. Absent in single-process
     * mode, where the process IS the slot.
     */
    broadcastAcceptingNewRooms?: (accepting: boolean) => void;
}
export interface DeploymentStatus {
    slot: DeploymentSlot;
    revision: string;
    acceptingNewRooms: boolean;
    activeRooms: number;
    connectedClients: number;
}
export interface DeploymentRuntime {
    /** Apply a drain/activate decision that another process of this slot made. */
    applyAcceptingNewRooms: (accepting: boolean) => void;
    health: () => Pick<DeploymentStatus, "slot" | "revision" | "acceptingNewRooms"> & {
        status: "ok";
    };
    status: () => DeploymentStatus;
    isAuthorized: (authorization: string | undefined) => boolean;
    isReady: () => Promise<boolean>;
    drain: () => DeploymentStatus;
    activate: () => DeploymentStatus;
    allowMatchmaking: (method: string) => boolean;
}
export declare function createDeploymentRuntime(options: DeploymentRuntimeOptions): DeploymentRuntime;
export declare function installDeploymentRoutes({ app, runtime }: {
    app: Express;
    runtime: DeploymentRuntime;
}): void;
//# sourceMappingURL=runtime.d.ts.map
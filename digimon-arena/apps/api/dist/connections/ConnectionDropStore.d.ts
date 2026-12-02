import type { ConnectionReport } from "@aegis/shared/protocol/ConnectionReport";
import type { AccountStore } from "#api/accounts/AccountStore";
import { type ResolvedConnectionDropOutcome } from "#api/connections/ConnectionDropOutcome";
export declare const CONNECTION_DROP_RETENTION_MS: number;
export type NewConnectionDrop = {
    roomId: string;
    matchId: string;
    accountId: string | undefined;
    displayName: string;
    seat: number;
    closeCode: number | undefined;
    droppedAt: number;
};
type ResolveDropParams = {
    id: number;
    outcome: ResolvedConnectionDropOutcome;
    resolvedAt: number;
};
type ClientReportParams = {
    id: number;
    report: ConnectionReport;
};
export declare class ConnectionDropStore {
    private readonly accounts;
    private lastCleanupAt;
    constructor(accounts: AccountStore);
    recordDrop(drop: NewConnectionDrop): Promise<number>;
    resolveDrop({ id, outcome, resolvedAt }: ResolveDropParams): Promise<void>;
    recordClientReport({ id, report }: ClientReportParams): Promise<void>;
    private removeExpired;
}
export {};
//# sourceMappingURL=ConnectionDropStore.d.ts.map
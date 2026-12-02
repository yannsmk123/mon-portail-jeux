import type { ConnectionErrorCode } from "@aegis/shared/protocol/ConnectionErrorCode";
type Params = {
    roomId: string;
    reason: ConnectionErrorCode;
    accountId?: string;
};
export declare function refuseJoin({ roomId, reason, accountId }: Params): never;
export {};
//# sourceMappingURL=refuseJoin.d.ts.map
import type { GameState } from "@aegis/shared/schema/GameState";
type AdmitGuestParams = {
    guestSessionId: string;
    readyDeferred: boolean;
};
type GuestApprovalGateParams = {
    readState: () => GameState;
    readSeatedSessionIds: () => string[];
    findAccountId: (sessionId: string) => string | undefined;
    admitGuest: (params: AdmitGuestParams) => void;
    removeGuest: (guestSessionId: string) => void;
};
type HandleMessageParams = {
    senderSessionId: string;
    payload: unknown;
};
export declare class GuestApprovalGate {
    private readonly params;
    private hostSessionId;
    private deferredReadySessionId;
    private readonly declinedSessionIds;
    private readonly declinedAccountIds;
    constructor(params: GuestApprovalGateParams);
    isHost(sessionId: string): boolean;
    isDeclinedAccount(accountId: string): boolean;
    wasDeclined(sessionId: string): boolean;
    blocksMatchStart(): boolean;
    noteSeated(sessionId: string): void;
    deferReady(sessionId: string): boolean;
    noteGuestDeparted(sessionId: string): void;
    handleMessage({ senderSessionId, payload }: HandleMessageParams): void;
}
export {};
//# sourceMappingURL=GuestApprovalGate.d.ts.map
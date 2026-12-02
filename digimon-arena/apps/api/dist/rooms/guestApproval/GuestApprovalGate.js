import { GuestApproval } from "@aegis/shared/protocol/GuestApproval";
export class GuestApprovalGate {
    constructor(params) {
        this.params = params;
        this.declinedSessionIds = new Set();
        this.declinedAccountIds = new Set();
        this.params.readState().guestApproval = GuestApproval.AWAITING_GUEST.value;
    }
    isHost(sessionId) {
        return sessionId === this.hostSessionId;
    }
    isDeclinedAccount(accountId) {
        return this.declinedAccountIds.has(accountId);
    }
    wasDeclined(sessionId) {
        return this.declinedSessionIds.has(sessionId);
    }
    blocksMatchStart() {
        const status = this.params.readState().guestApproval;
        return Object.values(GuestApproval).some((entry) => entry.value === status && entry.blocksMatchStart);
    }
    noteSeated(sessionId) {
        if (this.hostSessionId === undefined) {
            this.hostSessionId = sessionId;
            return;
        }
        if (sessionId !== this.hostSessionId) {
            this.params.readState().guestApproval = GuestApproval.PENDING.value;
        }
    }
    deferReady(sessionId) {
        if (!this.blocksMatchStart() || this.isHost(sessionId)) {
            return false;
        }
        this.deferredReadySessionId = sessionId;
        return true;
    }
    noteGuestDeparted(sessionId) {
        if (this.isHost(sessionId)) {
            return;
        }
        if (this.deferredReadySessionId === sessionId) {
            this.deferredReadySessionId = undefined;
        }
        this.declinedSessionIds.delete(sessionId);
        this.params.readState().guestApproval = GuestApproval.AWAITING_GUEST.value;
    }
    handleMessage({ senderSessionId, payload }) {
        if (!this.isHost(senderSessionId) || this.params.readState().guestApproval !== GuestApproval.PENDING.value) {
            return;
        }
        const message = readGuestApprovalMessage(payload);
        const guestSessionId = this.params.readSeatedSessionIds().find((sessionId) => !this.isHost(sessionId));
        if (!message ||
            guestSessionId === undefined ||
            message.guestSessionId !== guestSessionId ||
            this.declinedSessionIds.has(guestSessionId)) {
            return;
        }
        if (message.accept) {
            this.params.readState().guestApproval = GuestApproval.APPROVED.value;
            const readyDeferred = this.deferredReadySessionId === guestSessionId;
            this.deferredReadySessionId = undefined;
            this.params.admitGuest({ guestSessionId, readyDeferred });
            return;
        }
        this.declinedSessionIds.add(guestSessionId);
        const accountId = this.params.findAccountId(guestSessionId);
        if (accountId !== undefined) {
            this.declinedAccountIds.add(accountId);
        }
        this.params.removeGuest(guestSessionId);
    }
}
function readGuestApprovalMessage(payload) {
    if (typeof payload !== "object" || payload === null) {
        return undefined;
    }
    const { guestSessionId, accept } = payload;
    if (typeof guestSessionId !== "string" || typeof accept !== "boolean") {
        return undefined;
    }
    return { guestSessionId, accept };
}

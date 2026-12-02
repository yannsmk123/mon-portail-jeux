import { FeedbackStore } from "#api/bugs/FeedbackStore";
import { tokenBucketLimiter } from "#api/http/rateLimit";
const HISTORY_LIMIT = 20;
const allowReport = tokenBucketLimiter({ capacity: 5, refillMs: 60_000 });
export class MatchChatReports {
    constructor(accounts, now = Date.now) {
        this.accounts = accounts;
        this.now = now;
        this.messagesBySeat = new Map();
        this.reportByAccount = new Map();
    }
    record({ seat, accountId, text }) {
        const messages = this.messagesBySeat.get(seat) ?? [];
        this.messagesBySeat.set(seat, [
            ...messages.slice(1 - HISTORY_LIMIT),
            { senderId: accountId ?? null, text, sentAt: this.now() },
        ]);
    }
    canReport(reporter) {
        return !this.reportByAccount.has(reporter.accountId) && this.findEvidence(reporter).length > 0;
    }
    async report({ seat, accountId, roomId, matchId }) {
        const messages = this.findEvidence({ seat, accountId });
        let saved = this.reportByAccount.get(accountId);
        if (!saved) {
            if (!messages.length || !allowReport(accountId)) {
                return false;
            }
            saved = new FeedbackStore(this.accounts()).save({
                kind: "other",
                summary: "Match chat abuse report",
                description: JSON.stringify({
                    roomId,
                    matchId,
                    reporterId: accountId,
                    reportedId: messages.at(-1)?.senderId ?? null,
                    reportedAt: this.now(),
                    messages,
                }),
                cardIds: [],
                matchId,
            }, accountId, false);
            this.reportByAccount.set(accountId, saved);
        }
        try {
            await saved;
            return true;
        }
        catch {
            this.reportByAccount.delete(accountId);
            return false;
        }
    }
    clear() {
        this.messagesBySeat.clear();
        this.reportByAccount.clear();
    }
    findEvidence({ seat, accountId }) {
        const opponentSeat = seat === 0 ? 1 : 0;
        return (this.messagesBySeat.get(opponentSeat) ?? []).filter((message) => message.senderId !== accountId);
    }
}

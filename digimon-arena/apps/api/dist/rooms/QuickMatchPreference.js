import { QuickMatchPolicy } from "#api/rooms/QuickMatchPolicy";
export class QuickMatchPreference {
    constructor(params) {
        this.params = params;
    }
    async recordOpponents(accountIds) {
        const [first, second] = accountIds;
        await Promise.all([
            this.params.presence.setex(`aegis:quick-opponent:${first}`, second, QuickMatchPolicy.opponentRetentionSeconds),
            this.params.presence.setex(`aegis:quick-opponent:${second}`, first, QuickMatchPolicy.opponentRetentionSeconds),
        ]);
    }
    async isRecentOpponent(accountId, opponentId) {
        const [first, second] = await Promise.all([
            this.params.presence.get(`aegis:quick-opponent:${accountId}`),
            this.params.presence.get(`aegis:quick-opponent:${opponentId}`),
        ]);
        return first === opponentId || second === accountId;
    }
}

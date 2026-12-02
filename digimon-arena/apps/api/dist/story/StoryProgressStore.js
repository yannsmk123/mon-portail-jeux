import { normalizeStoryCompleted } from "@aegis/shared/story/normalizeStoryCompleted";
export class StoryProgressStore {
    constructor(accounts) {
        this.accounts = accounts;
    }
    async getProgress(accountId) {
        await this.accounts.ensureReady();
        const { rows } = await this.accounts.pool.query("SELECT battle_id FROM story_battle_completions WHERE account_id=$1 ORDER BY completed_at, battle_id", [accountId]);
        return { completed: normalizeStoryCompleted({ completed: rows.map((row) => row.battle_id) }) };
    }
    async recordVictory({ accountId, battleId, matchId }) {
        await this.accounts.ensureReady();
        await this.accounts.pool.query("INSERT INTO story_battle_completions (account_id, battle_id, match_id, completed_at) VALUES ($1, $2, $3, $4) ON CONFLICT (account_id, battle_id) DO NOTHING", [accountId, normalizeStoryCompleted({ completed: [battleId] })[0], matchId, Date.now()]);
    }
    async getGuestProgress(guestHash) {
        await this.accounts.ensureReady();
        const { rows } = await this.accounts.pool.query("SELECT battle_id FROM story_guest_completions WHERE guest_hash=$1 ORDER BY completed_at, battle_id", [guestHash]);
        return { completed: normalizeStoryCompleted({ completed: rows.map((row) => row.battle_id) }) };
    }
    async recordGuestVictory({ guestHash, battleId, matchId }) {
        await this.accounts.ensureReady();
        await this.accounts.pool.query("INSERT INTO story_guest_completions (guest_hash, battle_id, match_id, completed_at) VALUES ($1, $2, $3, $4) ON CONFLICT (guest_hash, battle_id) DO NOTHING", [guestHash, normalizeStoryCompleted({ completed: [battleId] })[0], matchId, Date.now()]);
    }
}

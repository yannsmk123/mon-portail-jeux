import type { AccountStore } from "#api/accounts/AccountStore";
import type { StoryProgress } from "@aegis/shared/story/StoryBattle";
type RecordGuestVictoryParams = {
    guestHash: string;
    battleId: string;
    matchId: string;
};
type RecordVictoryParams = {
    accountId: string;
    battleId: string;
    matchId: string;
};
export declare class StoryProgressStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    getProgress(accountId: string): Promise<StoryProgress>;
    recordVictory({ accountId, battleId, matchId }: RecordVictoryParams): Promise<void>;
    getGuestProgress(guestHash: string): Promise<StoryProgress>;
    recordGuestVictory({ guestHash, battleId, matchId }: RecordGuestVictoryParams): Promise<void>;
}
export {};
//# sourceMappingURL=StoryProgressStore.d.ts.map
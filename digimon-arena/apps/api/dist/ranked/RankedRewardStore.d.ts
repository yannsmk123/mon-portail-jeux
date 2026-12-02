import type { AccountStore } from "#api/accounts/AccountStore";
import type { RankedRewards } from "@aegis/shared/ranked/RankedContracts";
type EquipParams = {
    accountId: string;
    seasonId: number | null;
};
type OptInParams = {
    accountId: string;
    optedIn: boolean;
};
export declare class RankedRewardStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    getRewards(accountId: string): Promise<RankedRewards>;
    equipReward({ accountId, seasonId }: EquipParams): Promise<void>;
    setDiscordOptIn({ accountId, optedIn }: OptInParams): Promise<void>;
}
export {};
//# sourceMappingURL=RankedRewardStore.d.ts.map
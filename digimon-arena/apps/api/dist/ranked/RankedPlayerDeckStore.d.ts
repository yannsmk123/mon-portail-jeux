import type { AccountStore } from "#api/accounts/AccountStore";
import type { RankedPlayerDeck } from "@aegis/shared/ranked/RankedPlayerDeck";
type Params = {
    accountId: string;
    seasonId: number;
    format: string;
    viewerId?: string;
};
export declare class RankedPlayerDeckStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    getDecks({ accountId, seasonId, format, viewerId }: Params): Promise<RankedPlayerDeck[]>;
}
export {};
//# sourceMappingURL=RankedPlayerDeckStore.d.ts.map
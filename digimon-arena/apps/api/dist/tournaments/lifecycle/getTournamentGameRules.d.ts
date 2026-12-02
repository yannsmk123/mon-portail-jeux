import type { AccountStore, Tournament } from "#api/accounts/AccountStore";
type Params = {
    accounts: AccountStore;
    gameId: string;
};
export declare function getTournamentGameRules({ accounts, gameId }: Params): Promise<Tournament | undefined>;
export {};
//# sourceMappingURL=getTournamentGameRules.d.ts.map
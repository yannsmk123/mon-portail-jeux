import type { AccountStore } from "#api/accounts/AccountStore";
type Params = {
    accounts: AccountStore;
    now: number;
};
export declare function notifyTournamentPlayers({ accounts, now }: Params): Promise<number>;
export {};
//# sourceMappingURL=notifyTournamentPlayers.d.ts.map
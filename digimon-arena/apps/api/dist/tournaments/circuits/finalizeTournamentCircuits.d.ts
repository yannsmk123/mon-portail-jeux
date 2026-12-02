import type { AccountStore } from "#api/accounts/AccountStore";
type Params = {
    accounts: AccountStore;
    now: number;
};
export declare function finalizeTournamentCircuits({ accounts, now }: Params): Promise<number>;
export {};
//# sourceMappingURL=finalizeTournamentCircuits.d.ts.map
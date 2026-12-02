import type { AccountStore } from "#api/accounts/AccountStore";
type Params = {
    accounts: AccountStore;
    now: number;
};
export declare function scheduleCircuitTournaments({ accounts, now }: Params): Promise<number>;
export {};
//# sourceMappingURL=scheduleCircuitTournaments.d.ts.map
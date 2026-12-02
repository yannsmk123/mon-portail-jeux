import type { AccountStore } from "#api/accounts/AccountStore";
type Params = {
    accounts: AccountStore;
    now: number;
};
export declare function notifyOverdueOrganizers({ accounts, now }: Params): Promise<number>;
export {};
//# sourceMappingURL=notifyOverdueOrganizers.d.ts.map
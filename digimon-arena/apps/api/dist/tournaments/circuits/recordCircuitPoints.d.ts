import type { AccountStore } from "#api/accounts/AccountStore";
type Params = {
    accounts: AccountStore;
    now: number;
};
export declare function recordCircuitPoints({ accounts, now }: Params): Promise<number>;
export {};
//# sourceMappingURL=recordCircuitPoints.d.ts.map
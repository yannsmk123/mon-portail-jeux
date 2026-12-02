import type { PoolClient } from "pg";
import type { AccountStore } from "#api/accounts/AccountStore";
type RunFriendTransactionParams<T> = {
    accounts: AccountStore;
    accountIds: readonly string[];
    run: (client: PoolClient) => Promise<T>;
};
export declare function runFriendTransaction<T>({ accounts, accountIds, run, }: RunFriendTransactionParams<T>): Promise<T>;
export {};
//# sourceMappingURL=runFriendTransaction.d.ts.map
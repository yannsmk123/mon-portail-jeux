import type { PoolClient } from "pg";
import type { AccountStore } from "#api/accounts/AccountStore";
type Params<T> = {
    accounts: AccountStore;
    work: (db: PoolClient) => Promise<T>;
    serialize?: boolean;
};
export declare function runRankedTransaction<T>({ accounts, work, serialize }: Params<T>): Promise<T>;
export {};
//# sourceMappingURL=runRankedTransaction.d.ts.map
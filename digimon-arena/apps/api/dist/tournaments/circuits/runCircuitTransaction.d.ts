import type { PoolClient } from "pg";
import type { AccountStore } from "#api/accounts/AccountStore";
type Params<T> = {
    accounts: AccountStore;
    work: (db: PoolClient) => Promise<T>;
};
export declare function runCircuitTransaction<T>({ accounts, work }: Params<T>): Promise<T>;
export {};
//# sourceMappingURL=runCircuitTransaction.d.ts.map
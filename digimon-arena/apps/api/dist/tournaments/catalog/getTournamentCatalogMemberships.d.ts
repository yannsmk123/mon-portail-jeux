import type { AccountStore } from "#api/accounts/AccountStore";
import type { TournamentSummary } from "@aegis/shared/tournaments/index";
type Params = {
    accounts: AccountStore;
    accountId: string;
};
type Entry = NonNullable<TournamentSummary["myEntry"]>;
export declare function getTournamentCatalogMemberships({ accounts, accountId }: Params): Promise<Map<string, Entry>>;
export {};
//# sourceMappingURL=getTournamentCatalogMemberships.d.ts.map
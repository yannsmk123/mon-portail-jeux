import type { AccountStore } from "#api/accounts/AccountStore";
type Params = {
    accounts: Pick<AccountStore, "getRoomTicketAccountId">;
    canCreate: () => boolean;
    now?: () => number;
    wait?: (ms: number) => Promise<void>;
};
export declare function installQuickMatchPreference({ accounts, canCreate, now, wait, }: Params): () => void;
export {};
//# sourceMappingURL=installQuickMatchPreference.d.ts.map
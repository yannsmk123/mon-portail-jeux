import type { AccountStore } from "#api/accounts/AccountStore";
import type { DeckFormat } from "@aegis/shared/deckFormat";
export type RankedSearcherCount = {
    format: DeckFormat;
    searching: number;
};
type Params = {
    accounts: Pick<AccountStore, "ensureReady" | "pool">;
    slot: string;
    now?: number;
};
export declare function countRankedSearchers({ accounts, slot, now, }: Params): Promise<RankedSearcherCount[]>;
export {};
//# sourceMappingURL=countRankedSearchers.d.ts.map
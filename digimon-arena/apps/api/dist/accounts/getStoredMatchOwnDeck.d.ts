import type { UsedDeck } from "@aegis/shared/decks/UsedDeck";
import type { StoredMatchRecord } from "#api/accounts/AccountStore";
type Params = {
    record: StoredMatchRecord;
};
export declare function getStoredMatchOwnDeck({ record }: Params): UsedDeck | undefined;
export {};
//# sourceMappingURL=getStoredMatchOwnDeck.d.ts.map
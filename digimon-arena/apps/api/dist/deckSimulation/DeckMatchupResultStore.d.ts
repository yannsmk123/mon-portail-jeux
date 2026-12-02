import type { SavedMatchupResult } from "@aegis/shared/deckSimulation/SavedMatchupResult";
import type { AccountStore } from "#api/accounts/AccountStore";
import type { FinishedMatchup } from "#api/deckSimulation/FinishedMatchup";
export declare class DeckMatchupResultStore {
    private readonly accounts;
    private readonly now;
    constructor(accounts: AccountStore, now?: () => number);
    save({ accountId, deckId, deckKey, job }: FinishedMatchup): Promise<void>;
    latest({ accountId, deckId }: {
        accountId: string;
        deckId: string;
    }): Promise<SavedMatchupResult | undefined>;
}
//# sourceMappingURL=DeckMatchupResultStore.d.ts.map
import type { AccountStore } from "#api/accounts/AccountStore";
export declare class RankedArchetypeStore {
    private readonly accounts;
    private index;
    private indexLoadedAt;
    private readonly savedArchetypes;
    constructor(accounts: AccountStore);
    classifyPendingFacts(): Promise<number>;
    private savePresentation;
    private getReferenceIndex;
    private getDecks;
}
//# sourceMappingURL=RankedArchetypeStore.d.ts.map
import type { AccountStore } from "#api/accounts/AccountStore";
import type { DeckProviderId } from "@aegis/shared/deckProviders/DeckProvider";
type Params = {
    store: AccountStore;
    providerId: DeckProviderId;
};
export declare class ProviderSnapshotReader {
    private readonly params;
    constructor(params: Params);
    get(path: string): Promise<unknown>;
}
export {};
//# sourceMappingURL=ProviderSnapshotReader.d.ts.map
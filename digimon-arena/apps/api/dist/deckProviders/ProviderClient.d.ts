import type { DeckProviderId } from "@aegis/shared/deckProviders/DeckProvider";
import type { AccountStore } from "#api/accounts/AccountStore";
type Params = {
    store: AccountStore;
    providerId: DeckProviderId;
    apiKey?: string;
    fetcher?: typeof fetch;
};
export declare class ProviderClient {
    private readonly providerId;
    private readonly store;
    private readonly apiKey;
    private readonly fetcher;
    constructor({ store, providerId, apiKey, fetcher }: Params);
    get(path: string): Promise<unknown>;
}
export {};
//# sourceMappingURL=ProviderClient.d.ts.map
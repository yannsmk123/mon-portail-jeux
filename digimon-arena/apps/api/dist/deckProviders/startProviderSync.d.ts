import type { ProviderClient } from "#api/deckProviders/ProviderClient";
import type { AccountStore } from "#api/accounts/AccountStore";
import type { DeckProviderId } from "@aegis/shared/deckProviders/DeckProvider";
type Params = {
    store: AccountStore;
    client: ProviderClient;
    providerId: DeckProviderId;
    enabled: boolean;
};
export declare function startProviderSync({ store, client, providerId, enabled }: Params): () => void;
export {};
//# sourceMappingURL=startProviderSync.d.ts.map
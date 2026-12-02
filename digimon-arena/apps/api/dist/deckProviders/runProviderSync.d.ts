import type { AccountStore } from "#api/accounts/AccountStore";
import type { ProviderClient } from "#api/deckProviders/ProviderClient";
import type { DeckProviderId } from "@aegis/shared/deckProviders/DeckProvider";
type Params = {
    store: AccountStore;
    client: Pick<ProviderClient, "get">;
    providerId: DeckProviderId;
    signal?: AbortSignal;
    now?: Date;
};
export declare function runProviderSync({ store, client, providerId, signal, now, }: Params): Promise<number>;
export {};
//# sourceMappingURL=runProviderSync.d.ts.map
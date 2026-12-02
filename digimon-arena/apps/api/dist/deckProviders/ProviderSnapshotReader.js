import { ProviderError } from "#api/deckProviders/ProviderError";
export class ProviderSnapshotReader {
    constructor(params) {
        this.params = params;
    }
    async get(path) {
        const { store, providerId } = this.params;
        await store.ensureReady();
        const result = await store.pool.query("SELECT body, collected_at FROM deck_provider_snapshots WHERE provider=$1 AND key=$2", [providerId, path]);
        const snapshot = result.rows[0];
        if (!snapshot) {
            throw new ProviderError(503);
        }
        return {
            ...snapshot.body,
            providerDataCollectedAt: Number(snapshot.collected_at),
            providerDataStale: Number(snapshot.collected_at) < Date.now() - 7 * 86_400_000,
        };
    }
}

import { digilabProvider } from "#api/deckProviders/providers/digilab";
export function getDeckProvider(id) {
    return id === digilabProvider.value ? digilabProvider : undefined;
}

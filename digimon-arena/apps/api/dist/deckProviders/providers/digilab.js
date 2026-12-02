import { DeckProvider } from "@aegis/shared/deckProviders/DeckProvider";
import { ProviderSort } from "@aegis/shared/deckProviders/ProviderSort";
import { parseProviderResponse } from "#api/deckProviders/providers/parseProviderResponse";
function buildMetaPath({ format = "", page = 1, perPage = 20 } = {}) {
    const query = new URLSearchParams({ page: String(page), per_page: String(perPage) });
    if (format) {
        query.set("format", format);
    }
    query.set("sort", "entries");
    query.set("sort_dir", "desc");
    return `meta?${query}`;
}
function buildListsPath({ format = "", page = 1, perPage = 20, archetype = "", search = "", sort = ProviderSort.DATE.value, }) {
    const query = new URLSearchParams({ page: String(page), per_page: String(perPage) });
    if (format) {
        query.set("format", format);
    }
    if (archetype) {
        query.set("archetype_id", archetype);
    }
    if (search) {
        query.set("search", search);
    }
    query.set("sort", sort);
    query.set("sort_dir", sort === ProviderSort.PLACEMENT.value ? ProviderSort.PLACEMENT.direction : ProviderSort.DATE.direction);
    return `decklists?${query}`;
}
export const digilabProvider = {
    ...DeckProvider.DIGILAB,
    apiUrl: "https://digimon.digilab.cards/api/",
    keyVariable: "AEGIS_DIGILAB_API_KEY",
    parseResponse: parseProviderResponse,
    buildMetaPath,
    buildListsPath,
    buildDetailPath: (id) => `decklist/${id}`,
};

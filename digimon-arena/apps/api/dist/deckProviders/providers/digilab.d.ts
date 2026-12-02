import { ProviderSort } from "@aegis/shared/deckProviders/ProviderSort";
import { parseProviderResponse } from "#api/deckProviders/providers/parseProviderResponse";
type MetaParams = {
    format?: string;
    page?: number;
    perPage?: number;
};
type ListParams = MetaParams & {
    archetype?: string;
    search?: string;
    sort?: ProviderSort;
};
declare function buildMetaPath({ format, page, perPage }?: MetaParams): string;
declare function buildListsPath({ format, page, perPage, archetype, search, sort, }: ListParams): string;
export declare const digilabProvider: {
    value: "digilab";
    name: "DigiLab";
    url: "https://digilab.cards";
    profileExample: "https://digimon.digilab.cards/tamer/…";
    apiUrl: string;
    keyVariable: string;
    parseResponse: typeof parseProviderResponse;
    buildMetaPath: typeof buildMetaPath;
    buildListsPath: typeof buildListsPath;
    buildDetailPath: (id: number) => string;
};
export {};
//# sourceMappingURL=digilab.d.ts.map
export declare function getDeckProvider(id: unknown): {
    value: "digilab";
    name: "DigiLab";
    url: "https://digilab.cards";
    profileExample: "https://digimon.digilab.cards/tamer/…";
    apiUrl: string;
    keyVariable: string;
    parseResponse: typeof import("./providers/parseProviderResponse.js").parseProviderResponse;
    buildMetaPath: ({ format, page, perPage }?: {
        format?: string;
        page?: number;
        perPage?: number;
    }) => string;
    buildListsPath: ({ format, page, perPage, archetype, search, sort, }: {
        format?: string;
        page?: number;
        perPage?: number;
    } & {
        archetype?: string;
        search?: string;
        sort?: import("@aegis/shared/deckProviders/ProviderSort").ProviderSort;
    }) => string;
    buildDetailPath: (id: number) => string;
} | undefined;
//# sourceMappingURL=getDeckProvider.d.ts.map
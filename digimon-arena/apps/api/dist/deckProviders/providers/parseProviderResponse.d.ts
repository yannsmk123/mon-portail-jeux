import type { ProviderArchetype, ProviderDetail, ProviderList, ProviderPage } from "@aegis/shared/deckProviders/ProviderTypes";
import type { DeckFormat } from "@aegis/shared/deckFormat";
type Params = {
    body: unknown;
    kind: "meta" | "lists" | "detail";
    format?: DeckFormat;
};
export declare function parseProviderResponse({ body, kind, format, }: Params): ProviderPage<ProviderArchetype> | ProviderPage<ProviderList> | ProviderDetail;
export {};
//# sourceMappingURL=parseProviderResponse.d.ts.map
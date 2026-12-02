import { storyCatalogDecks } from "@aegis/shared/story/storyCatalogDecks";
import type { StoryCatalogDeck } from "@aegis/shared/story/StoryCatalogDeck";
type Params = {
    ref: keyof typeof storyCatalogDecks;
};
export declare function getStoryScenarioDeck({ ref }: Params): Pick<StoryCatalogDeck, "main" | "eggs">;
export {};
//# sourceMappingURL=getStoryScenarioDeck.d.ts.map
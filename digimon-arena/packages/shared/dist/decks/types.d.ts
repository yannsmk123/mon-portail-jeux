import type { CardColor } from "../schema/enums.js";
export type BlockLabel = string;
export interface DeckEntry {
    cardId: string;
    count: number;
}
export interface FamousDecklist {
    readonly mainDeck: readonly string[];
    readonly eggDeck: readonly string[];
}
/** A sourced, versioned deck recipe shared by gameplay and presentation. */
export interface FamousDeck {
    deckId: string;
    deckVersion: string;
    name: string;
    block: BlockLabel;
    archetype: string;
    colors: readonly CardColor[];
    source: string;
    sourceUrl?: string;
    sourceType?: "product_recipe" | "championship_deck" | "community_tournament_deck";
    anchorProduct?: string;
    approximation?: string;
    category?: "historical-meta" | "official-recipe" | "tournament-result";
    decklist: FamousDecklist;
}
/** Compatibility name used by the tournament bot subsystem. */
export type MetaDeck = FamousDeck;
export declare function expandDeckEntries(entries: readonly DeckEntry[]): string[];
export declare function defineMetaDeck(input: Omit<FamousDeck, "decklist" | "deckVersion"> & {
    revision: number;
    mainDeck: readonly DeckEntry[];
    eggDeck: readonly DeckEntry[];
}): FamousDeck;
//# sourceMappingURL=types.d.ts.map
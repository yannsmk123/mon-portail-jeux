import type { FamousDeck } from "./types.js";
/** Hand-authored recipes that predate the stored catalog format. */
export declare const VALIDATED_FAMOUS_DECKS: readonly FamousDeck[];
/** Every deck stored in `data/`, in collection order. */
export declare const CATALOG_DECKS: readonly FamousDeck[];
/** Complete recipes published on official Bandai product pages. */
export declare const OFFICIAL_PRODUCT_DECKS: readonly FamousDeck[];
/** Competitive results transcribed from community tournament archives. */
export declare const COMMUNITY_TOURNAMENT_DECKS: readonly FamousDeck[];
/** Every sourced deck recipe, including entries ahead of the operational pool. */
export declare const ALL_FAMOUS_DECKS: readonly FamousDeck[];
/** Finds a catalog preset by its stable identifier. */
export declare function famousDeckById(deckId: string, decks?: readonly FamousDeck[]): FamousDeck | undefined;
/**
 * A deck is exposed only when every card exists and is still legal. A recipe built around a
 * card the current banlist forbids outright cannot be adapted by trimming copies, so it is
 * withheld rather than offered as an unplayable preset.
 */
export declare function isFamousDeckAvailable(deck: FamousDeck): boolean;
export interface FamousDeckGroup {
    collection: string;
    decks: readonly FamousDeck[];
}
/**
 * Available deck recipes grouped from the most recent format collection to the oldest. Presets
 * are presented by archetype, so within one collection only the first available recipe of each
 * archetype is offered; later tournament results for the same archetype would read as duplicates.
 */
export declare function famousDeckGroups(decks?: readonly FamousDeck[]): FamousDeckGroup[];
export * from "./types.js";
export type { CatalogDeck, CatalogEntry, CatalogFile, CatalogTournament } from "./catalogSchema.js";
export { ADDITIONAL_COLLECTION_DECKS } from "./additionalCollections.js";
export { EX13_ROYAL_KNIGHTS_DECKS } from "./ex13.js";
export * from "./legality.js";
export * from "./community.js";
//# sourceMappingURL=index.d.ts.map
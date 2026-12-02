import { type FamousDeck } from "./types.js";
/** One stored card line: a card id with the copy count played. */
export interface CatalogEntry {
    cardId: string;
    name: string;
    qty: number;
    type: string;
}
/** The event a tournament result was played at. */
export interface CatalogTournament {
    name: string;
    date: string;
    region: string;
    placement: number;
    player: string;
    location?: string;
    organizer?: string;
    eventFormat?: string;
    participants?: number;
    record?: string;
}
/** The single stored shape every deck in `data/<collection>.json` follows. */
export interface CatalogDeck {
    id: string;
    revision: number;
    name: string;
    archetype: string;
    collection: string;
    formatBlock: string;
    colors: string[];
    sourceType: "community_tournament_deck" | "product_recipe";
    sourceUrl?: string;
    approximation?: string;
    tournament?: CatalogTournament;
    mainDeck: CatalogEntry[];
    eggDeck: CatalogEntry[];
}
export interface CatalogFile {
    collection: string;
    generatedAt: string;
    decks: CatalogDeck[];
}
/** Reads one stored deck into the runtime recipe shape shared by the client and the bots. */
export declare function catalogDeck(value: unknown): FamousDeck;
//# sourceMappingURL=catalogSchema.d.ts.map
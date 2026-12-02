import { type DeckFormat } from "../deckFormat.js";
export declare const MAIN_DECK_TARGET = 50;
export declare const EGG_DECK_TARGET = 5;
export interface DeckCards {
    mainDeck: readonly string[];
    eggDeck: readonly string[];
}
export interface DeckLegality {
    legal: boolean;
    unknownCards: string[];
    banViolations: [string, number][];
    pairViolations: [string, string][];
    formatViolations: string[];
}
/** Legality under the live banlist, the rule the lobby, the deck list and public decks all share. */
export declare function deckLegality(deck: DeckCards, options?: {
    unlimited?: boolean;
    format?: DeckFormat;
}): DeckLegality;
//# sourceMappingURL=legality.d.ts.map
import { type CardColor } from "@aegis/shared";
/**
 * Two legal-shaped, color-coherent test decks so a match can actually be dealt and
 * played (the headless harness and a manual two-client smoke test use these). They
 * are deliberately simple mono-color BT1 starter-style decks — playable, not
 * tournament-tuned.
 *
 * Deck-construction rules enforced by {@link assertLegalDeck} (Comprehensive Rules
 * §1-4 "Deck"):
 *   - exactly {@link MAIN_DECK_SIZE} (50) main-deck cards (Lv.3+ Digimon, Tamers,
 *     Options),
 *   - up to {@link MAX_EGG_DECK_SIZE} (5) Digi-Egg (Lv.2) cards in the egg deck,
 *   - no more than a card's `maxCountInDeck` copies (usually 4),
 *   - no Digi-Egg in the main deck and nothing but Digi-Eggs in the egg deck.
 *
 * The built decks are validated at module load, so a typo in an id or an illegal
 * count fails loudly (in tests / boot) rather than at deal time.
 *
 * A decklist is the wire shape the room's join options carry
 * (`{ mainDeck: string[]; eggDeck: string[] }`): a flat list of card ids, one entry
 * per physical copy. Card ids are the hyphenated form used everywhere
 * (`CardDefinition.cardId`, e.g. "BT1-010").
 */
/** Exactly this many cards in a legal main deck (Comprehensive Rules §1-4). */
export declare const MAIN_DECK_SIZE = 50;
/** At most this many cards in the Digi-Egg deck (Comprehensive Rules §1-4). */
export declare const MAX_EGG_DECK_SIZE = 5;
/** A decklist in the room's join-options shape (flat card-id lists, one per copy). */
export interface Decklist {
    mainDeck: string[];
    eggDeck: string[];
}
/**
 * Validate that a decklist is legal-shaped: exactly 50 main-deck cards, at most 5
 * egg cards, every id is a known card, no card exceeds its `maxCountInDeck`, and the
 * egg deck holds only Lv.2 Digi-Eggs while the main deck holds none. Throws on the
 * first violation (so a malformed test deck fails at load, not at deal time).
 */
export declare function assertLegalDeck(deck: Decklist): void;
/** Primary color of a deck (for logging / quick identification). */
export declare function deckColor(deck: Decklist): CardColor | undefined;
/** A legal mono-red BT1 test deck. */
export declare const RED_DECK: Decklist;
/** A legal mono-blue BT1 test deck. */
export declare const BLUE_DECK: Decklist;
/** The two test decks, seat 0 / seat 1. */
export declare const TEST_DECKS: readonly Decklist[];
/** Emergency bot decks if no catalog preset passes room legality. */
export declare const BOT_DECKS: readonly Decklist[];
//# sourceMappingURL=testDecks.d.ts.map
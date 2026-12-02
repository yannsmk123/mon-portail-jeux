import { type DeckFormat } from "@aegis/shared";
import { type Decklist } from "./testDecks.js";
/**
 * The deck the bot actually sits down with, guaranteed to pass the same gate the room
 * applies to a human deck.
 *
 * `isFamousDeckAvailable` only asks whether every card exists and is not outright banned.
 * `validateDecklist` asks more: an announced-but-unreleased card is illegal outside beta battle mode, and a
 * banned *pair* is illegal even though each card is fine alone. A preset can therefore
 * be "available" and still be rejected at seating — which used to throw out of
 * `seatPlayer` and strand the room with an empty opponent seat.
 *
 * This runs the authoritative gate for both requested and random presets. If the
 * requested preset cannot be played, the bot draws from the same legal catalog pool.
 */
export declare function playableBotDeck(requestedDeckId: string | undefined, format?: DeckFormat): Decklist;
//# sourceMappingURL=botDeck.d.ts.map
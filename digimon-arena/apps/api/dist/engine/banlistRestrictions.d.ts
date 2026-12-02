/**
 * Effective per-cardId copy caps derived from the rules knowledge base
 * (`data/kb/banlist.json`), the authoritative restriction source.
 *
 * `MaxCountInDeck` (usually 4, but higher for cards that allow more) unless an active
 * banlist restriction lowers it. We read the
 * raw `banlist.json` directly (single source of truth — a future scrape refresh is
 * picked up with no copy to keep in sync) and fold its event history as of
 * `BANLIST_AS_OF_DATE` (today): future-dated events are excluded, and among the
 * rest the latest event per cardId wins.
 * A `lift` action removes the restriction (cap returns to 4), regardless of the stale
 * `count` carried on the lift event; otherwise the event's `count` is the cap
 * (restricted -> its limit, banned -> 0).
 *
 * Banned pairs: `banned_pair` events carry `count: 0`, but such a card is illegal only
 * beside its partner, so its cap here stays the printed one. The partner linkage lives
 * in `@aegis/shared`'s `BANNED_PAIRS` (transcribed from the official restriction page,
 * which `banlist.json` does not capture) and is enforced in `deckValidation.ts`.
 */
export declare const DEFAULT_COPY_LIMIT = 4;
/** cardId -> active copy cap, only for cards a banlist restriction currently lowers. */
export declare const banlistRestrictionMap: ReadonlyMap<string, number>;
/**
 * The active copy cap for a cardId: the card's own `maxCountInDeck` (default 4, but
 * higher for cards that explicitly allow more — e.g. Vemmon BT11-061 at 50), lowered
 * by an active banlist restriction. Mirrors the client's
 * `min(maxCountInDeck, banlistLimit(...))`.
 */
export declare function effectiveCopyLimit(cardId: string): number;
//# sourceMappingURL=banlistRestrictions.d.ts.map
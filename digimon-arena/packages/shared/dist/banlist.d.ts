/**
 * Browser-compatible banlist restriction lookups. The authoritative source is
 * `data/kb/banlist.json`; its event history is replicated here so the
 * web client can enforce limits without a server round-trip.
 *
 * Restrictions are resolved **at a date**, not "latest wins": the default date is
 * today, while callers can still query historical formats explicitly. A restriction
 * starts applying on its effective date and stays in force until a later lift.
 *
 * Keep in sync with banlist.json `events`. Regenerate with:
 *   node -e "const b=require('./data/kb/banlist.json'); console.log(JSON.stringify(b.events))"
 */
export type RestrictionStatus = "restricted" | "banned" | "banned_pair";
export interface BanlistEntry {
    cardId: string;
    name: string;
    status: RestrictionStatus;
    count: number;
    effectiveDate: string;
}
/**
 * The date the banlist is read at: today's date in UTC. This keeps deck validation
 * aligned with the current official banlist instead of the card pool cutoff.
 */
export declare const BANLIST_AS_OF_DATE: string;
/** The active restrictions on `asOf`, with later events and lifts folded in. */
export declare function banlistAsOf(asOf?: string): Readonly<Record<string, BanlistEntry>>;
/** The restrictions in force under the current official banlist. */
export declare const banlistCurrent: Readonly<Record<string, BanlistEntry>>;
/**
 * Banned pairs: `cardId` may not share a deck with any card in `conflictsWith`.
 * Each card is legal on its own, up to its normal copy limit — only the
 * combination is illegal, and only from `effectiveDate` on.
 *
 * Transcribed from the "Banned Pairs" table on
 * https://world.digimoncard.com/rule/restriction_card/ (the scraped
 * `banlist.json` records the status but not the partner linkage).
 */
export declare const BANNED_PAIRS: ReadonlyArray<Readonly<{
    cardId: string;
    conflictsWith: readonly string[];
    effectiveDate: string;
    untilDate?: string;
}>>;
/** Every card that may not share a deck with `cardId` (the relation is symmetric). */
export declare function pairPartners(cardId: string, asOf?: string): string[];
/** Whether any banned pair could involve this card at all (deck contents decide legality). */
export declare function hasPairRestriction(cardId: string, asOf?: string): boolean;
/** The banned pairs a card list actually contains, as `[cardId, partnerCardId]`. */
export declare function bannedPairViolations(cardIds: readonly string[], asOf?: string): Array<[string, string]>;
export declare function getBanlistEntry(cardId: string): BanlistEntry | undefined;
/** Outright banned. Banned-pair cards are legal alone — see {@link bannedPairViolations}. */
export declare function isBanned(cardId: string): boolean;
export declare function isRestricted(cardId: string): boolean;
/**
 * The effective copy limit for a card, accounting for banlist restrictions and the
 * card's own maxCountInDeck (usually 4, but higher for cards like Vemmon BT11-061
 * that explicitly allow up to 50 copies). Banlist restrictions always lower the cap;
 * they never raise it above the card's printed limit.
 */
export declare function effectiveCopyLimit(cardId: string): number;
/**
 * Human-readable restriction label for display, or undefined if unrestricted.
 * Banned-pair cards get no label here: whether they are legal depends on the rest
 * of the deck, so the deck view labels them instead.
 */
export declare function restrictionLabel(cardId: string): string | undefined;
//# sourceMappingURL=banlist.d.ts.map
import type { BotProfileName } from "../../bot/profiles.js";
/**
 * Whether a short field is completed with bots, and with which ones — decided as pure arithmetic
 * over the numbers, so the policy can be read and tested without a database anywhere near it.
 *
 * The rules this encodes come from the implementation plan's "Bots" section, and the order they are
 * applied in is itself the policy:
 *
 *  1. **Below the minimum, cancel.** A field with fewer than two confirmed people is not an event
 *     with too few players, it is not an event. Filling it would produce a tournament a single
 *     person "wins" against machines, which is worse than not running it.
 *  2. **Only where bots were published.** `allowBots` must be on AND the ruleset must admit bots at
 *     all. Bots have no precedent in the official rules, so an official preset refuses them even if
 *     the flag were somehow set: a competitive event short of players takes byes and no-shows.
 *  3. **Never displace a person.** The plan is expressed as a count of bots to ADD; nothing here
 *     can remove, reorder or replace a confirmed human.
 *  4. **Never an illegal deck.** With no legal deck for the block, no bot is seated at all; the
 *     event runs short rather than seating a bot the server would reject at deal time.
 */
export type PlannedBot = {
    /** 0-based position in the fill, which is what makes the whole plan reproducible. */
    index: number;
    displayName: string;
    profile: BotProfileName;
    deckVersion: string;
};
export type BotFillPlan = 
/** Fewer than two confirmed people: the event must be cancelled, not completed with machines. */
{
    kind: "cancel";
    reason: "below_minimum";
}
/** No bot is added, and why. */
 | {
    kind: "none";
    reason: "bots_not_allowed" | "field_already_full" | "no_legal_bot_deck";
} | {
    kind: "fill";
    targetSize: number;
    bots: PlannedBot[];
};
/** A deck the plan may hand to a bot. Matches the shape `metaDecksForBlock` returns. */
export type FillableDeck = {
    deckVersion: string;
    name: string;
};
export type BotFillInput = {
    allowBots: boolean;
    /** Whether the tournament's ruleset preset admits bots at all (`TournamentRulesPreset.supportsBots`). */
    confirmedHumans: number;
    maxPlayers: number;
    decks: readonly FillableDeck[];
    /** Anything stable per tournament. The draw of names, profiles and decks is derived from it. */
    seed: string;
    randomStyles?: boolean;
    drawStyle?: () => number;
};
/**
 * Themed names for seated bots. Distinct from each other because a room refuses two players with
 * the same display name, and recognisably not people so a bracket never misrepresents who is
 * playing.
 */
export declare const BOT_DISPLAY_NAMES: readonly string[];
export declare function planBotFill(input: BotFillInput): BotFillPlan;
//# sourceMappingURL=botFill.d.ts.map
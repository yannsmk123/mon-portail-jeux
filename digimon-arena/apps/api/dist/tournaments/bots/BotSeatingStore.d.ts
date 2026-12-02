import type { AccountStore } from "../../accounts/AccountStore.js";
import { type MetaDeck } from "../../bot/metaDecks/index.js";
import { type AcquireTournamentLock } from "../participants/index.js";
import type { ParticipantRecord } from "../participants/index.js";
export type BotSeatingOutcome = {
    kind: "seated";
    targetSize: number;
    participantIds: string[];
} | {
    kind: "skipped";
    reason: "bots_not_allowed" | "field_already_full" | "no_legal_bot_deck";
} | {
    kind: "cancel";
    reason: "below_minimum";
} | {
    kind: "unavailable";
    reason: "tournament_not_found";
};
/**
 * Seats the bots that complete a short field, once and only at the close of check-in.
 *
 * "Once" is the hard part, and it is enforced by looking for bot participants before planning any:
 * a tournament that already has one is left exactly as it is. That makes the whole operation safe
 * to retry after a partial failure and safe for two API containers to attempt at the same time,
 * because the plan is derived under the tournament's row lock.
 *
 * A seated bot is an ordinary participant row in every respect the rest of the system cares about:
 * `status='active'` and a `deck_snapshot` copied in place, exactly like a human's frozen deck. Room
 * seating therefore reads one column for every participant and has no bot-shaped branch at all.
 * `bot_profile` and `bot_deck_version` are the provenance of that snapshot, not a second source of
 * truth for it.
 *
 * Shares the AccountStore's pool and migration run rather than opening a second one.
 */
export declare class BotSeatingStore {
    private readonly accounts;
    private readonly acquireLock;
    /** Seam: where the legal, versioned bot decks come from. Tests substitute a fixed list. */
    private readonly decksForBlock;
    private readonly drawStyle;
    constructor(accounts: AccountStore, acquireLock?: AcquireTournamentLock, 
    /** Seam: where the legal, versioned bot decks come from. Tests substitute a fixed list. */
    decksForBlock?: (block: string) => readonly MetaDeck[], drawStyle?: () => number);
    /**
     * Completes the field at check-in close, if the tournament's published policy allows it.
     *
     * Call this AFTER `ParticipantStore.closeCheckIn`, which is what turns confirmed entrants into
     * `active` participants with frozen decks. The count this plans against is that set — people who
     * showed up — never the registration list, so a no-show is a bye rather than a reason to seat a
     * machine in their place.
     */
    fillAtClose(input: {
        tournamentId: string;
        now?: number;
    }): Promise<BotSeatingOutcome>;
    /** The bots already seated in this tournament, oldest first. */
    bots(tournamentId: string): Promise<ParticipantRecord[]>;
    private apply;
    private existingBots;
    private activeHumanCount;
    private activeCount;
    private count;
    private mutate;
}
//# sourceMappingURL=BotSeatingStore.d.ts.map
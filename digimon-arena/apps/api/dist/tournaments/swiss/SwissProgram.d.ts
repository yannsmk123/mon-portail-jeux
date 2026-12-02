import type { LedgerEntry, MatchOutcome, PhaseView, StandingsRow, TournamentRules } from "@aegis/shared";
import type { AccountStore } from "../../accounts/AccountStore.js";
import { type AcquireTournamentLock } from "../participants/index.js";
import type { SeriesStore } from "../series/index.js";
export type SwissFailure = "tournament_not_found" | "not_swiss" | "no_active_participants" | "participant_without_account" | "pairing_failed" | "round_not_found" | "round_not_ready" | "round_has_open_matches" | "round_already_published" | "match_needs_organizer_decision";
export type SwissResult<T> = {
    ok: true;
    value: T;
} | {
    ok: false;
    reason: SwissFailure;
    detail?: string;
};
/** What closing a round did, so a caller can log or assert on the transition without re-reading. */
export type RoundCloseOutcome = {
    kind: "not_complete";
} | {
    kind: "already_closed";
} | {
    kind: "awaiting_manual_start";
} | {
    kind: "next_round_published";
    roundNumber: number;
} | {
    kind: "phase_frozen_for_top_cut";
    topCutSize: number;
} | {
    kind: "tournament_finished";
    winnerParticipantId: string | null;
};
/**
 * The Swiss lifecycle: freeze the structure, publish rounds, write the ledger, project standings,
 * and decide what happens when the last planned round closes.
 *
 * Two rules shape everything here.
 *
 * **Standings are always a projection of `tournament_result_ledger`, never a counter.** Nothing in
 * this module increments a stored score. A PLAYED match becomes ledger rows in one sweep at round
 * close; a bye is ledgered at publication instead, because a bye is decided the moment it is
 * awarded and nobody has to turn up for it. Both are keyed `(tournament, participant, round)`, so
 * the sweep is safe to run any number of times, and standings are recomputed from the whole ledger
 * on every read.
 *
 * **A round is published atomically or not at all.** The round row, every match of it, and every
 * match's `join_deadline_at` are written in one transaction — and {@link SwissProgram.mutate} rolls
 * that transaction back on a returned failure as well as a thrown one, so a refusal leaves the
 * database exactly as it found it and the retry sees the same world the first attempt did.
 *
 * Every command is idempotent, because the same commands are called from the result path, from
 * {@link SwissProgram.sweepOpenTournaments}, and from an organizer's manual nudge; none may
 * double-apply anything.
 *
 * **Known limit: `needs_organizer_decision` is a dead end until the arbitration slice lands.** A
 * confrontation that timed out tied in elimination, or whose series voided, has no result this
 * module may invent, so its round can never close. The sweep skips such rounds silently rather than
 * retrying them into an error log every tick; clearing them needs the judge commands slice 8 adds.
 */
export declare class SwissProgram {
    private readonly accounts;
    private readonly series;
    private readonly acquireLock;
    constructor(accounts: AccountStore, series: SeriesStore, acquireLock?: AcquireTournamentLock);
    /**
     * Starts a Swiss event: freezes the round count and Top Cut size from the confirmed field,
     * creates the Swiss phase and publishes round 1 — all in one transaction.
     *
     * Called after {@link ParticipantStore.closeCheckIn} has frozen the decks, because the confirmed
     * field is exactly the participants that call left `active`. Calling it again once a phase exists
     * returns that phase untouched: the freeze happened once and a late drop must never resize it.
     */
    startTournamentProgram(tournamentId: string, now?: number): Promise<SwissResult<PhaseView>>;
    /**
     * Closes a round once every match of it has resolved, writes the round's ledger rows, and
     * publishes the next round — or freezes the phase for the Top Cut, or finishes the event.
     *
     * Refuses while any match is still open: a Swiss round is a barrier, and pairing the next round
     * from a partial ledger would seat people against opponents chosen from results that had not
     * happened. Nothing is written on that refusal, so an in-progress round publishes no result of a
     * match that is still being played. (The round's bye, if it has one, was ledgered at publication —
     * it is not a played match and hiding it would only make the standings wrong.)
     *
     * Idempotent in both directions: a round already closed reports `already_closed` and touches
     * nothing, and re-running the sweep over an already-ledgered round inserts nothing (the ledger's
     * `(tournament, participant, round)` uniqueness is the key). Both the series-resolution seam and a
     * future scheduler call this, and they will race.
     */
    closeRoundIfComplete(roundId: string, now?: number): Promise<SwissResult<RoundCloseOutcome>>;
    /**
     * The production trigger. Wired to {@link SeriesStore}'s resolution seam, so the round closes as
     * soon as its last confrontation does — and, because the close is idempotent and re-derives
     * completeness from the database, a missed notification costs latency rather than correctness:
     * the next resolution, or a scheduler sweep, closes the round instead.
     *
     * A match with no round belongs to the legacy bracket and is not this module's business.
     */
    onSeriesResolved(matchId: string, now?: number): Promise<SwissResult<RoundCloseOutcome>>;
    /**
     * Advances every Swiss event that is able to advance, and reports how many moved.
     *
     * This is the recovery path, and the reason the tournament cannot be stalled by a lost message.
     * The resolution listener is a latency optimisation running in one process's memory: a crash
     * between the series COMMIT and the announce, a swallowed listener error, or simply the last
     * result arriving during a deploy all leave a round complete but unclosed, and nothing else would
     * ever look at it again. This looks at it again.
     *
     * Two half-states are repaired, both by re-deriving the truth from the database rather than
     * trusting any in-memory state:
     *  - a published round whose matches have all resolved is closed (which publishes its successor);
     *  - a running phase with NO open round and rounds still to play has its next round published,
     *    which is where a publication that failed and rolled back leaves the event.
     *
     * Cheap enough to call on every worker tick: one indexed query finds the candidates, and a
     * tournament with nothing to do costs one `not_complete` and no writes. Rounds parked on
     * `needs_organizer_decision` are skipped silently — they cannot be advanced without a judge, and
     * logging that every tick would bury the failures that do matter.
     *
     * WIRING POINT: the deadline worker (slice 4, a parallel agent's file) should call this on each
     * tick alongside its own deadline processing. It is deliberately not wired here — this module
     * exports the capability and the worker owns the schedule.
     */
    sweepOpenTournaments(now?: number): Promise<number>;
    /** One tournament's share of {@link sweepOpenTournaments}. True when it actually moved. */
    sweepTournament(tournamentId: string, now: number): Promise<boolean>;
    /** Publishes a round the phase is missing, in its own transaction. */
    private republishNextRound;
    startNextRound(tournamentId: string, now?: number): Promise<SwissResult<number>>;
    /** Every phase of a tournament as the wire shape the detail view renders. */
    phaseViews(tournamentId: string): Promise<PhaseView[]>;
    /**
     * The SWISS standings: a projection of the Swiss phase's rounds and nothing else.
     *
     * Scoped on purpose. The ledger holds every phase's results, and a Top Cut writes its own rows as
     * it is played — under a round numbering that continues the Swiss one. An unscoped projection
     * would therefore let a quarterfinal win, or a bracket bye, move the Swiss standings the cut was
     * made from, mid-cut, on the detail endpoint. The Swiss phase's rounds are 1..`plannedRounds` (its
     * own `round_offset` is 0, being the first phase), so that is the window.
     *
     * An event with no Swiss phase — a plain bracket — has no window to apply and projects the whole
     * ledger, exactly as before.
     */
    standings(tournamentId: string): Promise<StandingsRow[]>;
    /** Every ledger row of a tournament, oldest round first. Exposed for audit and tests. */
    ledger(tournamentId: string): Promise<LedgerEntry[]>;
    private standingsOn;
    /**
     * Pairs and persists one round: the round row, one match per pairing, the bye, and each match's
     * join deadline. Runs inside the caller's transaction — publication is atomic with whatever
     * decided to publish (the phase creation, or the previous round's close).
     *
     * The pairer's seed is the tournament id. Only round 1 consumes it, and the pairer salts it with
     * the round number itself, so the shuffle is reproducible per event and independent of the clock,
     * the insertion order of the roster, and the process that computed it. Later rounds are fully
     * determined by points, seed and id, so they need no entropy at all.
     */
    private publishRound;
    /** Every match of a round, with the outcome its series settled on (or why it has not). */
    private roundResults;
    private toMatchResult;
    private ledgerMatch;
    /**
     * Appends one ledger row, or does nothing if this participant already has one for this round.
     * `ON CONFLICT DO NOTHING` on the round-uniqueness index is what makes every command in this
     * module safe to retry: the ledger is the only place a result is counted, so an insert that
     * cannot happen twice is a result that cannot be counted twice.
     */
    private appendLedger;
    private phaseView;
    private roundContext;
    /**
     * One tournament's lifecycle mutations, serialized in this process and in one transaction.
     *
     * Rolls back on a returned failure, not only on a thrown one. Every command here reports its
     * refusals as `{ ok: false }` rather than by throwing, so committing those would persist exactly
     * the half-states the commands exist to prevent: a round closed and ledgered whose successor
     * failed to publish is unrecoverable, because the retry finds the round already closed and stops.
     * A failure must leave the database as it found it, so the retry sees the same world the first
     * attempt did.
     */
    private mutate;
}
/** How a series' official result becomes one ledger outcome per seat. */
/**
 * What one resolved confrontation means for each seat. Exported because the elimination bracket
 * writes the same ledger from the same mapping: two formats producing standings by two subtly
 * different tables of outcomes would be a bug nobody could see.
 */
export declare const MATCH_OUTCOMES: Record<ResolvedResult, [MatchOutcome, MatchOutcome]>;
type ResolvedResult = "participant0" | "participant1" | "draw" | "double_loss";
export declare function standingsConfig(rules: TournamentRules | null, tournamentId?: string): TournamentRules["standings"];
export {};
//# sourceMappingURL=SwissProgram.d.ts.map
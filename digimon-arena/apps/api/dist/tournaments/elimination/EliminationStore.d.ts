import type { LedgerEntry, ParticipantKind, PhaseKind } from "@aegis/shared";
import type { PoolClient } from "pg";
import type { AccountStore } from "../../accounts/AccountStore.js";
import { type AcquireTournamentLock } from "../participants/index.js";
import type { SeriesRecord } from "../series/index.js";
/** The smallest field that can run at all. Below this the event is cancelled, never bot-filled. */
export declare const MINIMUM_ELIMINATION_FIELD = 2;
/** The phase kind {@link EliminationStore.createBracket} creates for a whole-event bracket. */
export declare const ELIMINATION_PHASE_KIND = "single_elimination";
/**
 * Every phase kind this module owns. A bracket is a bracket whether it IS the event or is the Top
 * Cut of a Swiss one: the same slots, the same advancement, the same champion handling. Scoping the
 * reads to both kinds is what lets one implementation serve both, and it stays unambiguous because
 * a tournament holds at most one of them — a Swiss event has `swiss` + `top_cut`, a bracket event
 * has `single_elimination` alone.
 */
export declare const BRACKET_PHASE_KINDS: readonly PhaseKind[];
export type EliminationFailure = "tournament_not_found" | "not_single_elimination" | "field_too_small" | "already_started";
export type EliminationResult<T> = {
    ok: true;
    value: T;
} | {
    ok: false;
    reason: EliminationFailure;
};
export type EliminationSeat = {
    participantId: string | null;
    accountId: string | null;
    kind: ParticipantKind | null;
    displayName: string | null;
};
export type EliminationMatch = {
    id: string;
    round: number;
    position: number;
    status: "waiting" | "pending" | "finished" | "bye";
    seats: [EliminationSeat, EliminationSeat];
    winnerParticipantId: string | null;
};
export type BracketView = {
    tournamentId: string;
    phaseId: string;
    bracketSeed: string;
    size: number;
    rounds: number;
    matches: EliminationMatch[];
    championParticipantId: string | null;
};
/**
 * The single-elimination bracket for a program tournament.
 *
 * Two things separate it from the legacy bracket in `AccountStore`, and both are load-bearing:
 *
 *  - **A seat is a PARTICIPANT, not an Account.** That is what lets a bot occupy one. The account
 *    columns are still written for human seats, because presence, room tickets and the
 *    participant-facing views all read them, so a human seat carries both identities and a bot seat
 *    only the participant one.
 *  - **Every row belongs to a PHASE.** `tournament_matches` is shared with the Swiss program, which
 *    writes its own pairings into the same table. Scoping every read and every write by a phase of
 *    kind `single_elimination` is what stops this module from ever seeing — let alone overwriting —
 *    a published Swiss pairing. `resolveMatch` re-checks the phase kind of the match it was handed
 *    rather than trusting the caller, because the caller is a resolution listener that is told about
 *    EVERY confrontation in the system, Swiss ones included.
 *
 * Two invariants the module exists to protect:
 *
 *  - **A published pairing is never rewritten.** Creating a bracket that already exists returns the
 *    existing one; resolving a match that is already finished changes nothing. Every write restates
 *    the status it expected to find, so a retry cannot advance a winner twice.
 *  - **The draw is reproducible.** The seed is persisted and everything derived from it is pure
 *    (see `bracket.ts`), so re-reading after a restart yields the bracket that was published.
 *
 * Standings project from `tournament_result_ledger`, the same table the Swiss program writes, so an
 * elimination event has standings for the same reason a Swiss one does. The pure {@link ledger}
 * projection is a convenience for reading a bracket back; the TABLE is the source of truth.
 *
 * Shares the AccountStore's pool and migration run rather than opening a second one.
 */
export declare class EliminationStore {
    private readonly accounts;
    private readonly acquireLock;
    constructor(accounts: AccountStore, acquireLock?: AcquireTournamentLock);
    /**
     * Draws and publishes the bracket for a tournament whose field is closed.
     *
     * Idempotent: a tournament that already has an elimination phase gets its existing bracket back
     * untouched, so a retry after a partial failure — or a second caller racing the first — cannot
     * redraw a published round.
     *
     * Byes are resolved in the same transaction that publishes the bracket. A bye is not a match
     * anybody plays, so leaving it open would strand round 2 waiting on a confrontation that has no
     * second seat.
     */
    createBracket(input: {
        tournamentId: string;
        now?: number;
    }): Promise<EliminationResult<BracketView>>;
    /**
     * Publishes a bracket for a field whose seeding is already PERSISTED, inside a transaction the
     * caller owns.
     *
     * This is the Top Cut's entry point. Three things make it different from {@link createBracket},
     * and each is something the cut has to control:
     *
     *  - **The field is named, not derived.** A cut is the first N of a frozen standings order, not
     *    "everybody still active", so the caller passes the participant ids it admitted.
     *  - **The seeds are READ FROM THE ROW, not passed in.** `tournament_participants.top_cut_seed`
     *    is written by the same transaction moments earlier, and this reads it back. That is
     *    deliberate: a seed the bracket never reads is a stored value that could drift from the draw
     *    with nothing to notice, and the column exists precisely so the draw is explainable from the
     *    database alone. Reading it makes the persisted value load-bearing.
     *  - **The caller's transaction and lock.** The freeze, the seeds and the bracket are one atomic
     *    act; splitting them would leave a snapshot with no bracket, or a bracket drawn from seeds a
     *    concurrent write had already changed. The caller holds the tournament lock, so this must not
     *    take it again.
     *
     * `tournaments_played` is deliberately NOT counted here: the participants were counted when they
     * entered the event, and a Top Cut is a second phase of that event, not a second entry.
     */
    publishSeededBracket(input: {
        client: PoolClient;
        tournamentId: string;
        kind: PhaseKind;
        participantIds: readonly string[];
        now: number;
    }): Promise<BracketView>;
    /**
     * Advances the bracket for a confrontation the series module has just closed.
     *
     * This is the production trigger, registered in `tournaments/runtime.ts` as a resolution
     * listener, so nothing that plays a game — least of all `AegisRoom` — ever advances a bracket
     * itself. The listener is told about every confrontation in the system; a match that belongs to
     * another phase, or to no phase, is left alone.
     */
    onSeriesResolvedById(seriesId: string): Promise<void>;
    /** The same, for a caller that already holds the record. */
    onSeriesResolved(series: SeriesRecord): Promise<void>;
    private applyResolution;
    /**
     * Records one confrontation's winner and moves them on.
     *
     * Idempotent by restating the status it expects: a match already `finished` is left alone and no
     * second advancement happens, which is what makes a retried notification safe.
     *
     * Refuses outright for a match that is not part of an elimination phase. That guard is not
     * defensive decoration: the resolution listener fires for Swiss confrontations too, and this
     * method's next act is to write a winner and seat somebody into the following round.
     */
    resolveMatch(input: {
        matchId: string;
        winnerSeat: 0 | 1;
        seriesId?: string;
        reason: string;
        now?: number;
    }): Promise<void>;
    sweepAutomaticRounds(now?: number): Promise<number>;
    startNextRound(tournamentId: string, now?: number, automatic?: boolean): Promise<boolean>;
    bracket(tournamentId: string): Promise<BracketView | undefined>;
    /** The same read, inside a transaction the caller owns — so it can see its own uncommitted writes. */
    bracketOn(db: Queryable, tournamentId: string): Promise<BracketView | undefined>;
    /**
     * The bracket as ledger entries, derived from the match rows.
     *
     * A convenience projection for reading a bracket back, NOT the source of truth: what standings
     * project from is `tournament_result_ledger`, written by {@link resolveMatch}, exactly as the
     * Swiss program writes it. Keeping the derivation available is still worth it — it is how a test
     * or an operator checks that the table says what the bracket says.
     */
    ledger(tournamentId: string): Promise<LedgerEntry[]>;
    /**
     * The bracket phase of this tournament, if it has one, with the round numbering it occupies.
     *
     * Every read and write in this module goes through here. A tournament can hold several phases —
     * a Swiss phase and its Top Cut — and matches of all of them live in one table, so "this
     * tournament's matches" is never a safe question to ask. "This phase's matches" is.
     */
    private phaseOf;
    private createPhase;
    private getRoundStart;
    private insertSlots;
    private seatFirstRound;
    private resolveByes;
    /**
     * Carries a winner into the next slot, or ends the tournament when there is none.
     *
     * The champion update is guarded on the tournament not already being finished, so a retried
     * advancement cannot award `tournaments_won` twice.
     */
    private advance;
    /**
     * Writes what a resolved confrontation means: two ledger rows, and — where a person was involved
     * — one match record.
     *
     * The ledger is what standings read, and it uses the same outcome mapping and the same
     * round-unique idempotency key as the Swiss program, so an elimination event and a Swiss event
     * produce standings by exactly one code path.
     *
     * The match record is keyed by the SERIES rather than by a room: a best-of-three is one
     * competitive result, and one row per game would count it three times. A bot-involved
     * confrontation is recorded with the human in seat 0, an empty seat 1 and `opponentKind: "bot"`;
     * `recordMatch` deliberately leaves `player_stats` alone for those, so a bot result is visible in
     * a player's history and absent from their competitive counters. A bot-versus-bot confrontation
     * records nothing at all — there is no person whose history it belongs in.
     */
    private recordOutcome;
    /**
     * Appends one ledger row, or does nothing if this participant already has one for this round.
     * The `ON CONFLICT DO NOTHING` on the round-uniqueness index is what makes every command here
     * safe to retry: a result counted in exactly one place cannot be counted twice.
     */
    private appendLedger;
    private countEntries;
    /**
     * The named participants, ordered by the cut seed stored on their row.
     *
     * Throws rather than guessing when a named participant carries no seed: a bracket seeded from a
     * partially written field would silently draw the wrong cut, and the caller wrote those seeds in
     * this very transaction, so a missing one means the write above it did not happen.
     */
    private seededEntrants;
    private activeParticipants;
    /**
     * This phase's matches. `round` is the STORED, tournament-wide number, which is the phase's own
     * round plus its offset — the number the ledger and the match key use. Only the bracket
     * arithmetic works phase-locally, and it subtracts the offset where it does.
     */
    private readMatches;
    private participantIndex;
    private view;
    private sizeOf;
    private tournamentOf;
    private mutate;
}
type Queryable = Pick<PoolClient, "query">;
export {};
//# sourceMappingURL=EliminationStore.d.ts.map
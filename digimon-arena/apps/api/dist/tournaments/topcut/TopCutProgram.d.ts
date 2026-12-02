import type { StandingsRow } from "@aegis/shared";
import type { AccountStore } from "../../accounts/AccountStore.js";
import { type BracketView, EliminationStore } from "../elimination/index.js";
import { type AcquireTournamentLock } from "../participants/index.js";
export type TopCutFailure = "tournament_not_found" | "swiss_phase_not_frozen" | "bot_participant_in_cut";
export type TopCutResult<T> = {
    ok: true;
    value: T;
} | {
    ok: false;
    reason: TopCutFailure;
    detail?: string;
};
/** What one attempt at the transition did, so a caller can log it without re-reading the database. */
export type TopCutOutcome = {
    kind: "awaiting_manual_start";
} | {
    kind: "already_started";
    phaseId: string;
    bracket: BracketView;
} | {
    kind: "started";
    phaseId: string;
    bracket: BracketView;
    seeds: TopCutSeed[];
} | {
    kind: "finished_without_cut";
    winnerParticipantId: string | null;
};
/** One participant the cut admitted, with the standings rank the seed came from. */
export type TopCutSeed = {
    participantId: string;
    rank: number;
    seed: number;
};
/**
 * The seam between the Swiss phase and its Top Cut.
 *
 * It lives in neither of the modules it joins, and deliberately. `SwissProgram` may not depend on a
 * bracket — it would then have to know how a bracket is drawn to end an event. `EliminationStore`
 * may not depend on standings — `bracket.ts` says so in as many words, because a bracket that
 * re-derived its seeding from a mutable projection would draw a different cut every time it was
 * re-read. This module is what knows both, and it is the only thing that does.
 *
 * ## What one transition is
 *
 * Everything below happens in ONE transaction, under the tournament's lock:
 *
 *  1. the final Swiss standings are projected one last time and PERSISTED, row by row, into
 *     `tournament_standings_snapshots`;
 *  2. the eligible participants are picked off that order, top down;
 *  3. their cut seeds, 1..N, are written onto `tournament_participants.top_cut_seed`;
 *  4. the Top Cut phase is drawn from exactly those seeds, mirrored (1 × N, 2 × N-1, …);
 *  5. the Swiss phase moves from `frozen` to `finished`.
 *
 * They commit together because none of them means anything alone. A snapshot with no bracket is a
 * frozen order nobody used; a bracket with no snapshot is a cut with no evidence; seeds written
 * without either are a bracket the next re-read would draw differently.
 *
 * ## Why the snapshot is stored rather than re-projected
 *
 * Standings are a projection of `tournament_result_ledger`, and the Top Cut writes its OWN ledger
 * rows as it is played. Re-projecting after the cut therefore no longer yields the order the cut
 * was made from — the cut's wins and losses are mixed into it. The snapshot is the immutable
 * evidence of the decision, and it records `eligible` and `cut_seed` alongside the numbers so the
 * question "why is the ninth-placed player in the Top 8?" is answerable from the stored rows alone.
 *
 * ## Eligibility and the cut line
 *
 * "The first `topCutSize` ELIGIBLE participants" (implementation plan, "Entrada no Top Cut"): a
 * participant who dropped or was disqualified keeps their standings row — their results are real
 * and their opponents' tiebreakers depend on them — but they cannot be seated in a bracket they
 * have left, so the walk skips them and the next eligible player moves up. `topCutSize` itself is
 * never resized: it was frozen from the confirmed field at check-in close, and a later drop must
 * not shrink or grow the cut.
 *
 * There is no play-in for a tie at the cut line. `computeStandings` produces a TOTAL order — points,
 * then the ruleset's criteria, then registration seed, then participant id — so the boundary between
 * 8th and 9th is always decided, and it is decided by the same rule that decides every other
 * position. The two players' records may be identical; their standings positions are not.
 *
 * ## Idempotency and what actually serializes the callers
 *
 * The transition is reached from three places — the round-close notification, the sweep, and the
 * organizer's manual nudge — and they will race.
 *
 * **The row lock is the guarantee.** `SELECT … FOR UPDATE` on the tournament is taken as the first
 * act of the transaction and held to commit, so a second caller blocks there and finds the Top Cut
 * phase already created when it proceeds. The in-process lock is only an optimisation, and only
 * between callers that share THIS instance — which is why `index.ts` passes the runtime singleton
 * into the routes rather than letting them construct their own. Across processes (blue/green, more
 * than one API instance) it does nothing at all, and the row lock is doing all the work.
 *
 * Behind it, every step still restates what it expects to find: the snapshot's unique index makes a
 * second freeze insert nothing, an existing Top Cut phase short-circuits the whole thing, and the
 * seed write is by value rather than by increment.
 *
 * ## Known limit: a drop DURING the cut stalls its bracket
 *
 * Eligibility is decided once, at the freeze. A player who drops after being seated has no bracket
 * effect at all: their confrontation stays `pending`, nobody advances, and the round waits. That is
 * deliberate — a bracket is not a Swiss round and cannot simply re-pair around an absence, and
 * awarding the win automatically would let a concession decide a title with nothing audited. The
 * resolution is the arbitration slice's judge commands (disqualify / award), landing in a parallel
 * branch; until then the attendance ladder's no-show path is what moves such a match, and anything
 * it cannot settle parks on `needs_organizer_decision` by design.
 */
export declare class TopCutProgram {
    private readonly accounts;
    private readonly elimination;
    private readonly acquireLock;
    constructor(accounts: AccountStore, elimination: EliminationStore, acquireLock?: AcquireTournamentLock);
    /**
     * Runs the transition for one tournament, if its Swiss phase is sitting frozen and waiting for it.
     *
     * Safe to call on anything: an event with no frozen phase, no cut configured, or a Top Cut that
     * already exists all report what they are and write nothing.
     */
    startTopCut(tournamentId: string, now?: number, automatic?: boolean): Promise<TopCutResult<TopCutOutcome>>;
    /**
     * The recovery path, and the reason a lost notification costs latency rather than a stalled
     * event: every Swiss phase parked in `frozen` is a transition that has not happened yet.
     *
     * Cheap on every tick — one indexed query, and a tournament whose cut already exists costs one
     * short-circuit and no writes. Wired into the deadline worker's sweep alongside
     * `SwissProgram.sweepOpenTournaments`.
     */
    sweepFrozenSwissPhases(now?: number): Promise<number>;
    /** The frozen standings of a phase, as evidence rather than as a projection. */
    snapshot(tournamentId: string): Promise<TopCutSnapshotRow[]>;
    /**
     * The standings to PUBLISH for this event, once they have been frozen.
     *
     * `undefined` while no snapshot exists, so the caller falls back to the live Swiss projection.
     * Once one does exist it is the answer, and re-projecting is never correct again: the final
     * standings of the Swiss phase are a settled fact, and the only thing that could still change
     * them is the Top Cut writing its own results into the same ledger.
     *
     * This is also what gives `tournament_standings_snapshots` a reader. A table written and never
     * read is a claim of evidence rather than evidence — the same trap the dead-IR audit exists to
     * catch elsewhere in this codebase.
     */
    frozenStandings(tournamentId: string): Promise<StandingsRow[] | undefined>;
    private transition;
    /**
     * Writes the standings as they stand, once, for every participant — not only the ones that made
     * the cut. Everybody's final position is part of the record: prizes, ratings and any later
     * dispute are all about the whole order, not the top eight of it.
     */
    private freezeSnapshot;
    private standingsOn;
}
export type TopCutSnapshotRow = {
    participantId: string;
    rank: number;
    points: number;
    eligible: boolean;
    cutSeed: number | null;
};
//# sourceMappingURL=TopCutProgram.d.ts.map
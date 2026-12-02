import type { PoolClient } from "pg";
import type { AccountStore } from "../../accounts/AccountStore.js";
import { type AcquireTournamentLock } from "../participants/index.js";
/**
 * Which command a due row runs.
 *
 * The attendance ladder is two kinds rather than one rung that reschedules itself, because each
 * rung has to re-read presence before it acts. Splitting them makes "a player who turns up between
 * rungs cancels the remainder" a property of the queue — the match-loss row is only ever enqueued
 * by the game-loss rung deciding it is still warranted — instead of a condition somebody must
 * remember to re-check inside a loop.
 *
 * There is deliberately no row for the manual's warning. A warning is issued to a player who DID
 * turn up, late but inside the grace; it describes an arrival, not an instant, so nothing has to
 * wake up to notice it. The game-loss rung records whether the absentee had arrived late-but-in-
 * grace, which is the audit trail the warning was for.
 */
export type DeadlineKind = "join_game_loss" | "join_match_loss" | "series_deadline";
export type DeadlineRecord = {
    id: string;
    kind: DeadlineKind;
    tournamentId: string;
    /** The match id for the attendance ladder, the series id for the shared-clock timeout. */
    subjectId: string;
    dueAt: number;
    leaseExpiresAt: number | null;
    leasedBy: string | null;
    executedAt: number | null;
    result: string | null;
};
export type EnqueueDeadline = {
    kind: DeadlineKind;
    tournamentId: string;
    subjectId: string;
    dueAt: number;
    now: number;
};
/** How long a claimed row stays this worker's, before any other worker may retry it. */
export declare const DEADLINE_LEASE_MS = 30000;
/**
 * How many due rows one pass claims.
 *
 * Sized against the lease, not against throughput: a pass leases its whole batch up front, so the
 * batch must finish well inside {@link DEADLINE_LEASE_MS} or the tail of it becomes claimable by
 * another worker while this one is still running it. Each command is a handful of small
 * transactions — milliseconds — so twenty is orders of magnitude inside a thirty-second lease, and
 * a backlog is drained by successive passes rather than by one long one. The lease is also renewed
 * per row, so the exposure is one command's duration rather than the batch's.
 *
 * Overrunning anyway is survivable rather than corrupting: the other worker re-runs an idempotent
 * command and only one of them records the execution.
 */
export declare const DEADLINE_BATCH_SIZE = 20;
type Queryable = Pick<PoolClient, "query">;
/**
 * Adds one deadline to the queue, on a caller-supplied client so it can commit with whatever
 * created the thing being scheduled.
 *
 * Idempotent through `UNIQUE (kind, subject_id)`: enqueueing the same rung for the same subject
 * twice inserts once. That is what lets workers race the same ladder step across overlapping
 * fixed-slot instances without producing two copies of the rung that follows it.
 *
 * Returns whether this call was the one that inserted, which is only interesting to a caller that
 * wants to log the difference.
 */
export declare function insertDeadline(db: Queryable, input: EnqueueDeadline): Promise<boolean>;
/**
 * The persisted deadline queue: enqueue, lease, record.
 *
 * Separate from the scheduler that runs the commands so that `SeriesStore` can enqueue a series
 * clock inside the transaction that creates the series without importing the command layer that
 * imports `SeriesStore` back.
 *
 * Shares the AccountStore's pool and migration run rather than opening its own.
 */
export declare class DeadlineQueue {
    private readonly accounts;
    private readonly acquireLock;
    constructor(accounts: AccountStore, acquireLock?: AcquireTournamentLock);
    enqueue(input: EnqueueDeadline): Promise<boolean>;
    /**
     * Takes a short lease on the due rows nobody else is working, and returns them.
     *
     * `FOR UPDATE SKIP LOCKED` is the cross-process half: two API containers scanning the same
     * queue take disjoint sets rather than blocking on each other or handing both the same row.
     * `lease_expires_at <= now` is the recovery half: a worker that died between claiming and
     * executing leaves rows that become claimable again the moment its lease lapses.
     *
     * The claim runs in its own transaction, deliberately not the command's: a command may take
     * minutes' worth of locks inside `SeriesStore`, and holding the queue rows for that long would
     * serialise every other worker behind it. The lease, not the row lock, is what excludes them.
     *
     * `acquireLock` is the in-process half of the same guarantee, exactly as in `ParticipantStore`:
     * two schedulers sharing one queue instance cannot interleave their claim transactions. It is
     * also the only half a test can observe, because pg-mem PARSES `FOR UPDATE SKIP LOCKED` and then
     * ignores it — it has neither row locks nor skipping, so under pg-mem the statement is an
     * ordinary SELECT. Production relies on the real clause; this seam is what makes the claim
     * deterministic in a test, and exactly-once across genuinely separate processes rests on the
     * lease plus the commands' own idempotency, not on this lock.
     */
    claimDue(now: number, leasedBy: string, limit?: number): Promise<DeadlineRecord[]>;
    private claimTransaction;
    /**
     * Records the outcome, and reports whether THIS worker was the one that recorded it.
     *
     * `executed_at IS NULL` is the last line of exactly-once accounting: if two workers ran the same
     * command anyway — pg-mem has no row locks, and a lapsed lease legitimately allows it — only one
     * of them counts it as executed. The commands themselves are idempotent, so the second one
     * changed nothing; this is what stops it being REPORTED as work done.
     */
    markExecuted(id: string, now: number, result: string): Promise<boolean>;
    /**
     * Hands a claimed row back unexecuted, for an outcome that is not yet knowable.
     *
     * A row released this way is due again immediately. That is the point: a command that stopped
     * because the state moved under it — a player arriving mid-transaction, a clock extended by
     * overtime — must not be retired with an answer it did not actually give. Retiring it would
     * silently drop a penalty; releasing it costs one more pass.
     */
    releaseLease(id: string): Promise<void>;
    postpone(id: string, dueAt: number): Promise<void>;
    /** Extends this worker's hold before it starts a command, so the lease covers one command. */
    renewLease(id: string, now: number, leasedBy: string): Promise<void>;
    find(kind: DeadlineKind, subjectId: string): Promise<DeadlineRecord | undefined>;
    pending(now: number): Promise<DeadlineRecord[]>;
    /** Test seam for a worker that claimed a row and then died: force its lease to lapse. */
    expireLease(id: string, at: number): Promise<void>;
    private transaction;
}
/**
 * Retires every unexecuted deadline still pointed at a subject, because the thing they were
 * watching is over.
 *
 * Called when a confrontation is decided, on a caller-supplied client so it commits with the
 * decision. Without it a resolved series leaves its own clock and the remaining attendance rung
 * queued: both would later fire, find nothing to do, and log — the match-loss rung after a
 * best-of-one game loss, the shared clock after a 2-0. Neither could corrupt anything, since every
 * command re-checks, but a queue that retires its own obsolete work is the difference between a
 * log line that means something and one that never does.
 */
export declare function retireDeadlines(db: Queryable, subjectIds: readonly string[], at: number, result: string, exceptId?: string): Promise<void>;
/**
 * A UUID derived from a deadline row and a purpose, so a command that inserts a row can insert
 * exactly the same row twice.
 *
 * This is what makes an administrative game loss safe to execute twice: the synthetic game it
 * records carries a primary key computed from the deadline that ordered it, so the second attempt
 * collides instead of adding a second win to the score.
 */
export declare function derivedUuid(seed: string, purpose: string): string;
export {};
//# sourceMappingURL=DeadlineQueue.d.ts.map
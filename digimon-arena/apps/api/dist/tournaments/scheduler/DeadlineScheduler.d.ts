import type { AccountStore } from "../../accounts/AccountStore.js";
import { type SeriesStore } from "../series/SeriesStore.js";
import { DeadlineQueue } from "./DeadlineQueue.js";
/** Wall clock as a value, so no branch in this module ever calls `Date.now()` itself. */
export type Clock = () => number;
/**
 * Why a deadline row stopped where it did. Recorded on the row and logged, so a command that
 * correctly did nothing is distinguishable from one that never ran.
 */
export type DeadlineResultCode = "game_loss_applied" | "match_loss_applied" | "both_absent_no_penalty" | "double_no_show_resolved" | "double_no_show_needs_organizer_decision" | "series_resolved" | "series_needs_organizer_decision" | "cancelled_both_present" | "cancelled_series_closed" | "skipped_no_rules_snapshot" | "skipped_tournament_closed" | "skipped_no_join_deadline" | "skipped_subject_missing" | "skipped_no_opponent" | "retry_deadline_not_reached" | "retry_presence_changed" | "postponed_game_in_progress";
/**
 * Runs the tournament's persisted deadlines.
 *
 * Two things make this safe to run on every API instance at once. Rows are claimed under
 * `FOR UPDATE SKIP LOCKED` with a short lease, so instances take disjoint work and a dead
 * instance's work becomes claimable again on its own. And every command is idempotent, so the
 * cases the lease cannot cover — a lapsed lease, an overlap between fixed-slot instances — apply
 * once anyway.
 *
 * Every policy number is read from the tournament's frozen `rules_snapshot`. There is no constant
 * in this file for a grace period, a penalty threshold or a tie rule: an event created last month
 * must resolve by the rules it was created under, not by whatever the presets say today.
 *
 * ## The attendance timeline
 *
 * All three attendance numbers are offsets from ONE origin: the moment the round was published,
 * when the confrontation became playable. The queue does not store that origin — it stores the
 * `join_deadline_at` the round publisher wrote and the UI counts down to — so this module derives
 * it back out: `base = join_deadline_at - joinGraceMs`. All three values come from the same frozen
 * snapshot, so the derivation cannot disagree with the value it inverts.
 *
 *     base ──── joinGraceMs ────▶ join_deadline_at
 *     base ──── gameLossAtMs ───▶ game-loss rung
 *     base ──── matchLossAtMs ──▶ match-loss rung
 *
 * With the pinned presets (grace = game loss = 5 min, match loss = 10 min) the game-loss rung
 * lands exactly on `join_deadline_at` and the match loss five minutes later, which is the manual's
 * "game loss at 5 minutes late, match loss at 10". Reading the penalties as offsets from
 * `join_deadline_at` instead would put them at 10 and 15 minutes, which is the misreading this
 * derivation exists to make impossible.
 */
export declare class DeadlineScheduler {
    private readonly accounts;
    private readonly series;
    readonly queue: DeadlineQueue;
    private readonly workerId;
    constructor(accounts: AccountStore, series: SeriesStore, queue?: DeadlineQueue);
    /**
     * Starts the attendance ladder for one confrontation, from the `join_deadline_at` its round
     * publication wrote.
     *
     * `dueAt` is the join deadline itself — the instant the UI counts down to — and NOT when the
     * first penalty applies. This derives that: the first rung is queued at `base + gameLossAtMs`,
     * or straight at `base + matchLossAtMs` for a ruleset with no game-loss step.
     *
     * Returns whether a ladder was queued. `false` means one already exists for this match, which is
     * ordinarily a duplicate call and harmless — but note that a match re-published after an
     * arbitration decision would also read as already-laddered and get no second ladder. That is a
     * deliberate gap, not an oversight: re-arming a retired ladder is an arbitration concern, and
     * D2 owns it. The caller is given the boolean so a re-publication path can notice.
     */
    enqueueJoinDeadline(input: {
        tournamentId: string;
        matchId: string;
        dueAt: number;
        now: number;
    }): Promise<boolean>;
    /**
     * Arms the attendance ladder for every published match that does not have one yet.
     *
     * Round publication writes `join_deadline_at` but runs inside the Swiss/Top Cut transaction,
     * which cannot see this queue's module; the worker's sweep calls this instead. `NOT EXISTS` over
     * ALL ladder kinds — including retired rows — keeps two policies at once: a match is never
     * re-armed after its ladder ran (the deliberate no-second-ladder rule), and a crash between
     * publication and the first sweep costs one tick of latency, never a missing ladder.
     */
    armPendingJoinLadders(now: number): Promise<number>;
    /**
     * Claims every due row this worker can take, runs it, and reports how many it retired.
     *
     * The count is of rows THIS call recorded a terminal outcome for: neither a row another worker
     * recorded first nor a row released for retry counts, which is what makes "exactly once" an
     * observable number rather than a claim.
     *
     * One failing command does not abandon the batch. Its lease is left to lapse so a later pass
     * retries it, which is only correct because every command is idempotent.
     *
     * A backlog — the queue after an outage, or after a restart — is drained here at full speed
     * rather than replayed in real time. Rungs that were hours late all fire within seconds of each
     * other, in due order, each re-checking the state it acts on. That is the intended recovery
     * behaviour: the penalties are decided by the instants recorded on the rows, not by when the
     * process happened to come back.
     */
    processDueDeadlines(now: number): Promise<number>;
    /**
     * Puts a machine decision in the same trail the organizer's decisions go into.
     *
     * The acceptance criterion is that EVERY action is reconstructible from the ledger, and a
     * confrontation lost to a clock is as much a decision as one a judge made — more common, and the
     * one a player is likelier to dispute. Only outcomes that actually changed the tournament are
     * recorded; a rung that found both players present and cancelled itself changed nothing and would
     * only be noise in a trail meant to be read.
     *
     * Written AFTER `markExecuted` rather than inside the command's transaction, which is the one
     * place this module's trail is weaker than arbitration's: the deadline row is the exactly-once
     * gate, so a crash in the gap loses the audit line but not the decision. Using the deadline id as
     * the command id keeps a retry a replay rather than a duplicate. The alternative — threading a
     * client through every command — would restructure the scheduler for a strictly smaller gain than
     * the queue's own `executed_at`/`result` columns already provide.
     */
    private recordDecision;
    private execute;
    /**
     * The shared clock ran out. The score on the board decides first; only a genuine tie reaches the
     * snapshot's timeout policy, and an elimination tie reaches nobody — it parks for a judge.
     */
    private runSeriesDeadline;
    /**
     * One rung of the attendance ladder, re-decided from the presence that exists right now.
     *
     * The ladder never advances blind. Whatever the previous rung concluded, this one reads presence
     * again: an opponent who turned up in the meantime cancels the remainder simply by not being
     * absent any more, and nothing further is enqueued.
     *
     * The read here is unlocked, so the decision it produces travels INTO the command as
     * `expectedAbsentSeats` and is re-checked under `FOR UPDATE` before anything is written. If
     * presence moved in between — both players arriving mid-command is precisely the case that would
     * otherwise kill a series a millisecond after it started — the command refuses and the row is
     * released to be decided again.
     *
     * Boundaries are INCLUSIVE: a rung applies at exactly its instant, never a millisecond later.
     */
    private runAttendanceRung;
    /**
     * The first penalty. One absentee loses a game; both absent lose nothing yet.
     *
     * A double no-show is NOT resolved here. At this instant the confrontation is five minutes old
     * and either player can still walk in and play it; ending it now would take a match away from
     * two people over a rung that, for a single absentee, costs only one game. So the ladder walks
     * on and the match-loss rung — the instant the manual says the whole confrontation is forfeit —
     * is where two empty seats end it.
     */
    private runGameLossRung;
    /** The last rung: the absentee forfeits the confrontation, or two empty seats end it by policy. */
    private runMatchLossRung;
    /**
     * Seats that count as present without anybody arriving.
     *
     * A bot never opens a panel, so a seat it occupies would otherwise sit "absent" for ever and
     * hand its human opponent a no-show win at the ten-minute mark. A bot is seated by the server;
     * it is at the table by definition.
     *
     * Returns `undefined` when the match has an empty seat that is NOT a bot — a bye, or a bracket
     * slot nobody has been placed in — because there is no confrontation to penalise anybody over.
     *
     * TODO(C2): the null-account test is a stand-in. `tournament_matches` does not yet carry
     * participant ids, so "a seat with no account, in an event that has bot participants" is the
     * closest available reading of "this seat is a bot". Once the bot-seating work links matches to
     * `tournament_participants`, replace this with a direct read of that participant's `kind` — the
     * seam exists so that change lands in one function.
     */
    private seatsPresentByDefinition;
    private hasBotParticipants;
    /**
     * A series parked for a judge is not a quiet outcome. It is logged at error level and left
     * recorded on the row, because nothing downstream will move that confrontation until a person
     * decides it.
     */
    private reportSeries;
}
//# sourceMappingURL=DeadlineScheduler.d.ts.map
import type { ParticipantRecord, ParticipantResult } from "#api/tournaments/participants/ParticipantStore";
import type { AccountStore } from "../../accounts/AccountStore.js";
import { type TournamentEvent } from "../audit/index.js";
import type { EliminationStore } from "../elimination/index.js";
import type { ParticipantStore } from "../participants/index.js";
import type { SeriesRecord, SeriesStore } from "../series/index.js";
import type { SwissProgram } from "../swiss/index.js";
export type ArbitrationFailure = "tournament_not_found" | "not_organizer" | "reason_required" | "series_not_found" | "match_not_found" | "participant_not_found" | "not_a_participant" | "series_already_resolved" | "series_not_resolved" | "round_closed" | "bracket_advanced" | "tournament_finished" | "pairings_not_editable";
/**
 * `replayed` and `alreadyApplied` are two different ways for a command to change nothing, and the
 * caller wants to tell them apart:
 *
 *  - **replayed** — THIS command ran before, recognised by its `commandId`. `event` is the original.
 *  - **alreadyApplied** — a DIFFERENT command already put the subject in the state this one asks
 *    for: an organizer cancelling an event that is already cancelled, or disqualifying an entrant
 *    already thrown out. There is no event, because nothing changed and an append-only trail must
 *    not record a change that did not happen.
 *
 * Both answer 200. A retry that omitted its `commandId` is still a retry, and an idempotent command
 * that finds its work already done has succeeded; answering 409 would make honest retries look like
 * failures, which is the opposite of what idempotence is for.
 */
export type ArbitrationResult<T> = {
    ok: true;
    /** Absent when nothing changed: the change belongs to the earlier command, not to this call. */
    value: T | undefined;
    event: TournamentEvent | undefined;
    replayed: boolean;
    alreadyApplied: boolean;
} | {
    ok: false;
    reason: ArbitrationFailure;
};
/** How an organizer settles a confrontation the server could not settle for itself. */
export type SeriesDecision = {
    kind: "winner_account";
    accountId: string;
} | {
    kind: "winner_participant";
    participantId: string;
} | {
    kind: "draw";
} | {
    kind: "double_loss";
};
/** What every arbitration command carries, whatever it decides. */
type CommandEnvelope = {
    tournamentId: string;
    actorAccountId: string;
    reason: string;
    /**
     * The caller's idempotency key. Two requests bearing the same id are ONE command: the second
     * finds the first's audit row, changes nothing, and reports the original outcome. A caller that
     * omits it gets a fresh id, which means a retried request without one really is a second command.
     */
    commandId?: string;
    now?: number;
};
/**
 * The organizer's commands, and the only path by which a human overrules the server.
 *
 * Three properties hold for every command here, and each is load-bearing:
 *
 *  - **Authorized.** The organizer is the tournament's creator or any judge (`ParticipantStore.canArbitrate`).
 *    There is no judge role table yet and inventing one is a bigger design than this slice; the
 *    check lives in one place so adding roles later is a change to one function.
 *  - **Audited, transactionally.** The `tournament_events` row is written by the same transaction
 *    as the change, through the `audit` callbacks the stores accept. A trail that could disagree
 *    with the state it describes is worse than none, so the two commit together or neither does.
 *  - **Idempotent on `commandId`.** The audit row's `UNIQUE (tournament_id, command_id)` is the
 *    idempotency key for the whole command, not just for its trail: a replay is detected before the
 *    change is applied a second time.
 *
 * The reason is mandatory everywhere, checked here before anything is read and again by the ledger.
 */
export declare class ArbitrationService {
    private readonly accounts;
    private readonly participants;
    private readonly series;
    private readonly swiss;
    private readonly elimination;
    dropParticipant(input: {
        tournamentId: string;
        accountId: string;
        now?: number;
    }): Promise<ParticipantResult<ParticipantRecord>>;
    swapPairings(input: CommandEnvelope & {
        firstMatchId: string;
        firstSeat: 0 | 1;
        secondMatchId: string;
        secondSeat: 0 | 1;
    }): Promise<ArbitrationResult<void>>;
    constructor(accounts: AccountStore, participants: ParticipantStore, series: SeriesStore, swiss: SwissProgram, elimination: EliminationStore);
    /** The single authorization question every command asks. Exposed so the routes ask the same one. */
    canArbitrate(tournamentId: string, accountId: string): Promise<boolean>;
    /** Every event of one tournament, oldest first. Organizer-only at the route; open here. */
    trail(tournamentId: string): Promise<TournamentEvent[]>;
    /**
     * Settles a confrontation the server parked or could not finish.
     *
     * This is the way out of `needs_organizer_decision` — an elimination confrontation tied on its
     * clock, or a double no-show in a cut — and it is also how a still-running confrontation is ended
     * by judgement (a match played out away from the table, a ruling on a dispute). It flows through
     * `SeriesStore.overrideResolution`, which announces exactly as a played-out result does, so the
     * round closes and the bracket advances through the normal path rather than through a second one
     * that would have to be kept in step with it.
     *
     * Refuses a series that is already `resolved`; changing one of those is {@link correctResult} and
     * is far more constrained.
     */
    decideSeries(input: CommandEnvelope & {
        seriesId: string;
        decision: SeriesDecision;
    }): Promise<ArbitrationResult<SeriesRecord>>;
    /**
     * A player gives the confrontation to their opponent.
     *
     * Callable by the organizer OR by the conceding player themselves — a concession is the one
     * arbitration outcome a participant is entitled to ask for, since it can only ever cost them the
     * match. It is recorded as a match loss for the conceder, whatever the score on the board, which
     * is what "concedes the match" means; conceding a single game is a room-level action and not this.
     */
    concedeMatch(input: CommandEnvelope & {
        matchId: string;
        byAccountId: string;
    }): Promise<ArbitrationResult<SeriesRecord>>;
    /**
     * Throws a participant out, and settles what they leave behind.
     *
     * Three things happen, in this order and for this reason: the participant's status becomes
     * `disqualified`, which is what every future pairing already reads; each of their still-open
     * confrontations is awarded to the opponent, because a round cannot close around an entrant who
     * is gone; and the Swiss sweep is nudged so a round whose last open confrontation this was
     * actually closes rather than waiting for the next tick.
     *
     * The result ledger is not touched. Results already recorded are facts, and their opponents'
     * tiebreakers are computed from them — a disqualification removes a player from the future, never
     * from the past. That is the "compensating events only" rule the plan states, applied to a DQ.
     */
    disqualify(input: CommandEnvelope & {
        participantId: string;
    }): Promise<ArbitrationResult<{
        participantId: string;
        resolvedMatchIds: string[];
    }>>;
    /** Ends an event that will not run, with the reason finally persisted rather than merely echoed. */
    cancelTournament(input: CommandEnvelope): Promise<ArbitrationResult<{
        status: "cancelled";
        voidedRoomIds: string[];
    }>>;
    /**
     * Replaces the official result of a confrontation that was already decided.
     *
     * **What is correctable, and why nothing more is.** A correction is only accepted while the
     * match's round is still open. Closing a round writes one `tournament_result_ledger` row per
     * participant, under a UNIQUE index on `(tournament, participant, round)`, and the pairings of
     * every later round are computed from those rows. So once the round has closed there is no
     * compensating event available — the only way to express the correction would be to REWRITE the
     * ledger rows the next round was already built on, which is precisely the mutation the plan
     * forbids ("no change that invalidates a round already published") and the one thing that would
     * make the trail unreplayable.
     *
     * Concretely:
     *
     * | Situation | Correctable | Refusal |
     * |---|---|---|
     * | Swiss match, round still open | yes | — |
     * | Swiss match, round closed | no | `round_closed` |
     * | Elimination match, bracket already advanced the winner | no | `bracket_advanced` |
     * | Match with no result yet | no — use {@link decideSeries} | `series_not_resolved` |
     * | Tournament already finished | no | `tournament_finished` |
     *
     * The remedy for an uncorrectable mistake is the honest one: it stays on the record, and the
     * organizer's options are a compensating decision in a later round or cancelling the event. Both
     * are visible in the trail; a silent rewrite would not be.
     */
    correctResult(input: CommandEnvelope & {
        matchId: string;
        decision: SeriesDecision;
        correctedWins?: [number, number];
    }): Promise<ArbitrationResult<SeriesRecord>>;
    private applyOverride;
    /**
     * The shared spine: authorize, demand a reason, detect a replay, run the body, log the outcome.
     *
     * The replay check reads the trail BEFORE the body runs, so a retried command never re-applies
     * its change — the ledger's `UNIQUE (tournament_id, command_id)` is the backstop for the race,
     * this is the fast path that keeps a double-click from double-deciding.
     */
    private run;
    private refuse;
    /** Where a match sits: its round's status, or null when it belongs to no round at all. */
    private matchPlacement;
    private matchSeats;
    /** The confrontations a departing participant leaves unfinished, and which seat they occupy. */
    private openMatchesOf;
}
export {};
//# sourceMappingURL=ArbitrationService.d.ts.map
import type { GameStatus, ParticipantKind, SeriesScoreView, SwissTimeoutPolicy } from "@aegis/shared";
import type { PoolClient } from "pg";
import type { AccountStore } from "../../accounts/AccountStore.js";
import type { AuthoritativeGameResult, ClaimTournamentGame, GameAuthorization } from "../TournamentManager.js";
import { type AcquireTournamentLock, type ParticipantDeckSnapshot } from "../participants/index.js";
export type SeriesStatus = "playing" | "overtime" | "resolved" | "needs_organizer_decision";
export type SeriesOfficialResult = "participant0" | "participant1" | "draw" | "double_loss" | "voided";
export type GameResult = "participant0" | "participant1" | "draw" | "voided";
/**
 * How a series ends when its shared clock runs out. Swiss carries the tie rule from the frozen
 * rules snapshot; elimination carries none, because no elimination confrontation may end tied and
 * the state tiebreak the manual calls for needs game-state metrics the room does not expose yet.
 * Until it does, the honest outcome is a pause for an audited organizer decision, never an
 * invented winner.
 */
export type SeriesTimeoutPolicy = {
    kind: "swiss";
    onTie: SwissTimeoutPolicy;
} | {
    kind: "elimination";
};
export type SeriesFailure = "match_not_found" | "match_not_ready" | "tournament_cancelled" | "not_a_participant" | "series_not_found" | "series_already_resolved" | "no_games_remaining" | "authorization_invalid" | "authorization_expired" | "authorization_consumed" | "game_not_found" | "game_already_claimed" | "game_already_finished" | "deck_not_frozen" | "room_mismatch" | "deadline_not_reached" | "no_deadline" | "presence_changed";
export type SeriesResult<T> = {
    ok: true;
    value: T;
} | {
    ok: false;
    reason: SeriesFailure;
};
/**
 * Who occupies a seat. A human is named by their Account, which is what every existing caller — the
 * HTTP surface, the room, the legacy bracket — already has. A bot has no Account and is named by
 * its participant row instead.
 *
 * The asymmetry is deliberate and is the whole security story for bot seats: an account holder is
 * identified by a session, so `{ kind: "account" }` can be derived from a request. A participant id
 * cannot be derived from any request, so `{ kind: "bot" }` is only ever constructed server-side, by
 * the code that seated the bot in the first place. Nothing over HTTP or over the Colyseus join
 * builds one.
 */
export type SeriesSeatHolder = {
    kind: "account";
    accountId: string;
} | {
    kind: "bot";
    participantId: string;
};
/** Accepts the field an existing caller already passes, or the bot form. Exactly one must be set. */
export type SeatHolderInput = {
    accountId: string;
    participantId?: undefined;
} | {
    participantId: string;
};
/** Told that one confrontation ended, whichever way it ended. See {@link SeriesStore.onResolved}. */
export type SeriesResolutionListener = (event: {
    matchId: string;
    seriesId: string;
    tournamentId: string;
}) => void | Promise<void>;
export type GameRecord = {
    id: string;
    seriesId: string;
    gameIndex: number;
    roomId: string | null;
    status: GameStatus;
    result: GameResult | null;
    resultReason: string | null;
    allocatedAt: number;
    claimedAt: number | null;
    finishedAt: number | null;
    /**
     * The deck each seat actually played this game with, copied from the participant's frozen snapshot
     * when the room claimed the seat. Null for a seat that never entered, and for every game played
     * before the column existed. This — not `tournament_participants.deck_snapshot` — is what the
     * record of a PLAYED game means: the participant row keeps moving, this one does not.
     */
    deckSnapshots: [ParticipantDeckSnapshot | null, ParticipantDeckSnapshot | null];
};
export type SeriesRecord = {
    id: string;
    matchId: string;
    tournamentId: string;
    participantAccountIds: [string | null, string | null];
    /** The participant row behind each seat. Populated for bots, and for humans the program bracket seats. */
    participantIds: [string | null, string | null];
    winsRequired: number;
    wins: [number, number];
    status: SeriesStatus;
    startedAt: number;
    seriesDeadlineAt: number | null;
    officialResult: SeriesOfficialResult | null;
    resolutionReason: string | null;
    resolvedAt: number | null;
    version: number;
    games: GameRecord[];
};
/**
 * What every administrative decision needs, including the presence it was decided on.
 *
 * `expectedAbsentSeats` is the important field. The caller decides what to do from a read of
 * presence taken OUTSIDE any transaction, and presence can change in the gap — both players
 * arriving between the read and the write is exactly how a just-started series would otherwise be
 * killed by a penalty aimed at the empty table that preceded it. So the decision travels with the
 * presence it assumed, this module re-derives presence under `FOR UPDATE`, and a mismatch refuses
 * the command rather than applying it. The caller's remedy is to look again, not to force it.
 *
 * `alwaysPresentSeats` covers seats that cannot arrive because nobody has to: a bot is seated by
 * the server, so it is at the table by definition. It is static input rather than a lookup here,
 * because unlike presence it cannot change while the command runs.
 */
export type AdministrativeCommand = {
    tournamentId: string;
    matchId: string;
    reason: string;
    winsRequired: number;
    seriesDurationMs: number | null;
    expectedAbsentSeats?: readonly (0 | 1)[];
    alwaysPresentSeats?: readonly (0 | 1)[];
    /**
     * The deadline row that ordered this, when one did. It is what makes the command idempotent —
     * the synthetic game's key derives from it — and it is excluded when a decision retires the
     * deadlines watching the confrontation, so a row never cancels the outcome it is producing.
     */
    commandId?: string;
    now?: number;
};
export type MatchPresence = {
    matchId: string;
    tournamentId: string;
    participantAccountIds: [string | null, string | null];
    participantIds: [string | null, string | null];
    presentAt: [number | null, number | null];
    joinDeadlineAt: number | null;
    series: SeriesRecord | undefined;
};
/**
 * What a room learns from an authorization. The account, its display name and the deck it froze at
 * check-in all travel with the token, so a tournament room needs no second credential to know who
 * just joined and needs no client input to know what they may play.
 */
export type GameEntry = {
    authorization: GameAuthorization;
    /**
     * Null for a bot seat, which has no Account. A caller that seats a network client MUST refuse a
     * null here: it means the authorization belongs to a bot and was never meant to travel to a
     * client at all.
     */
    accountId: string | null;
    /** Set for a bot seat; also set for a human whose seat the program bracket knows by participant. */
    participantId: string | null;
    kind: ParticipantKind;
    displayName: string;
    deck: ParticipantDeckSnapshot;
    /** Rows the claim path writes through. Internal; a caller has no use for it. */
    binding: {
        authorization: AuthorizationRow;
        game: GameRecord;
        replaying: boolean;
        seat: 0 | 1;
    };
};
export type ClaimedGame = GameEntry;
/**
 * A room reporting an outcome that contradicts the one already recorded for the same game. This is
 * never a race to absorb quietly: two different authoritative results for one game mean either two
 * rooms played it or a room replayed it, and both are corruption of the tournament record.
 */
export declare class ConflictingGameResultError extends Error {
    readonly gameId: string;
    readonly recorded: GameResult;
    readonly reported: GameResult;
    constructor(gameId: string, recorded: GameResult, reported: GameResult);
}
/** How long an issued authorization can be redeemed for. */
export declare const AUTHORIZATION_TTL_MS = 120000;
/**
 * The confrontation layer: presence, the shared clock, per-game authorization, and the score.
 *
 * The whole point of this module is that a game does not know it is part of a series and a room
 * does not know which game it is running. `AegisRoom` validates one authorization, plays one game
 * and reports one result; every decision that follows — whether another game opens, whether the
 * confrontation is over, what the timeout means — is made here, from persisted state.
 *
 * The clock is the invariant to protect: `series_deadline_at` is written once, when both players
 * are present, and no later operation touches it. Game 2 therefore inherits the deadline by having
 * nowhere else to read it from, rather than by a caller remembering to copy it.
 *
 * Shares the AccountStore's pool and migration run rather than opening a second one.
 */
export declare class SeriesStore {
    private readonly accounts;
    private readonly acquireLock;
    private readonly resolutionListeners;
    constructor(accounts: AccountStore, acquireLock?: AcquireTournamentLock);
    /**
     * Registers who is told that a confrontation ended.
     *
     * This module deliberately knows nothing about rounds — closing one is the program's business —
     * but it is the only place that knows WHEN a confrontation ends, whichever way it ended. The
     * listener is called after the transaction commits, never inside it: the round close it triggers
     * opens its own transaction, and nesting the two on one client would deadlock. A listener that
     * throws is logged and swallowed, because a room reporting a legitimate game result must not be
     * failed by a downstream projection.
     *
     * Registered rather than injected because a listener needs this store to exist first. Idempotent
     * consumers are mandatory: the same resolution may be announced more than once.
     *
     * A LIST rather than one slot, because more than one thing legitimately reacts to a resolution —
     * a Swiss round asking whether it can close, an elimination bracket advancing a winner — and one
     * of them silently replacing the other is a whole format quietly not progressing. Each listener
     * is called in turn and each failure is logged on its own: one broken projection must not stop
     * the others being told.
     */
    addResolutionListener(listener: SeriesResolutionListener): void;
    /**
     * Records that a confrontation ended, whichever way it ended, in the audit ledger.
     *
     * This is the ordinary case — a series settled by the games people actually played — and it is in
     * the trail for the same reason the exceptional cases are: a ledger holding only no-shows and
     * judge rulings can explain an unusual result but cannot rebuild the tournament from itself.
     *
     * Written here, in the one place every resolution passes through, rather than in each of the four
     * writers that can settle a series. Post-commit and on its own connection: the resolution is
     * already durable by this point and a failing trail must never undo a played-out result.
     *
     * The command id carries the series' `version`, which increments on every close. That is what lets
     * a CORRECTED result append a second resolution event instead of being swallowed as a replay of
     * the first — the trail keeps both, and a replay takes the last one per series, which is what
     * makes a correction reconstructible rather than invisible.
     */
    private recordResolution;
    private announceIfResolved;
    /**
     * Records that one participant has arrived, and starts the series once both have.
     *
     * `winsRequired` and `seriesDurationMs` come from the tournament's frozen rules snapshot, chosen
     * by the caller: which of the swiss / top-cut / final durations applies is phase context this
     * slice does not own yet. A null duration means the format runs untimed.
     *
     * Presence is first-arrival-wins, so calling this twice never moves the clock: the second call
     * reports the same state the first produced.
     *
     * `tournamentId` is not decoration: the caller reads `winsRequired` and the duration out of ONE
     * tournament's frozen ruleset, so the match had better belong to that tournament. Without the
     * check, anybody seated in a real match could create their own event with a best-of-one, untimed
     * preset and, by arriving second through it, start the real series under those rules. A match
     * that belongs to a different tournament reads as absent rather than forbidden, so the endpoint
     * cannot be used to probe which match ids exist.
     */
    markPresent(input: {
        tournamentId: string;
        matchId: string;
        winsRequired: number;
        seriesDurationMs: number | null;
        now?: number;
    } & SeatHolderInput): Promise<SeriesResult<MatchPresence>>;
    /**
     * Issues a short-lived authorization for exactly the series' next unfinished game, allocating
     * that game if it does not exist yet.
     *
     * Issued per participant, not per series: both players must enter the same room, and a single
     * shared single-use token would let whichever of them redeemed it first lock the other out. The
     * "one live authorization per series" rule still holds, one level up — an authorization only ever
     * names the next unfinished game, so two games of one series can never be enterable at once.
     *
     * A caller whose own authorization is still live gets a fresh one, and the old one expires in the
     * same transaction, so a seat never holds two live tokens.
     */
    authorizeNextGame(input: {
        seriesId: string;
        now?: number;
        ttlMs?: number;
    } & SeatHolderInput): Promise<SeriesResult<GameAuthorization>>;
    /**
     * Validates an authorization and reports who it belongs to and what deck they froze — WITHOUT
     * binding a room or consuming anything.
     *
     * This exists so a room can run its own cheap checks (name, seat already taken, room type) before
     * taking any exclusive claim. A claim made before a rejection would pin a Tournament Game to a
     * room nobody ever entered, and the UNIQUE room_id means no second room could ever pick it up.
     */
    inspectAuthorization(input: {
        gameId: string;
        authorizationToken: string;
        roomId: string;
        now?: number;
    }): Promise<SeriesResult<GameEntry>>;
    /**
     * Binds a room to the authorized game. The first participant to arrive claims the room; the
     * second finds it already claimed by that same room and is admitted. Any other room is refused,
     * so one game can never be played twice.
     */
    claimGame(input: ClaimTournamentGame & {
        now?: number;
    }): Promise<SeriesResult<ClaimedGame>>;
    /**
     * Everything an authorization asserts, validated once and shared by {@link inspectAuthorization}
     * and {@link claimGame} so the two can never disagree about who may enter a room.
     *
     * The deck comes from `tournament_participants.deck_snapshot`, frozen when check-in closed. A
     * tournament game is played with the deck the participant registered, full stop — the client's
     * own `deck` option is not consulted, and an account with no frozen deck cannot be seated at all.
     */
    private entryFor;
    /**
     * Marks the game as actually under way, once the room starts the match. Only a claimed game can
     * begin, so a late transition finds nothing to update and changes nothing.
     */
    markGamePlaying(gameId: string, roomId: string, now?: number): Promise<boolean>;
    releaseUnstartedGame(gameId: string, roomId: string): Promise<boolean>;
    /**
     * Records one game's authoritative outcome and accumulates the series score.
     *
     * Idempotent by construction: the same game reporting the same outcome again — a retry, a
     * duplicated shutdown hook — changes nothing and succeeds. The same game reporting a DIFFERENT
     * outcome throws {@link ConflictingGameResultError}, because that can only mean the game was
     * played twice.
     *
     * A drawn game is not a win for anybody. It closes its own game slot and leaves the series open,
     * so the next game is authorized against the same, still-running clock; if the slots run out
     * first, the score as it stands is what the deadline resolves on.
     */
    recordGameResult(input: AuthoritativeGameResult): Promise<SeriesResult<SeriesRecord>>;
    /**
     * Applies the timeout policy when the shared clock runs out.
     *
     * The score already on the board decides first — whoever is ahead on game wins takes the
     * confrontation. Only a genuine tie reaches the policy, and only Swiss has one that can settle
     * it. An elimination tie parks the series in `needs_organizer_decision`: the manual's state
     * tiebreak needs metrics the room does not publish yet, and guessing a winner in a cut is worse
     * than pausing for a judge.
     *
     * Idempotent: a series already resolved is returned untouched, so a scheduler that retries a
     * lease it thought it lost cannot re-resolve it.
     */
    resolveSeriesByDeadline(input: {
        seriesId: string;
        policy: SeriesTimeoutPolicy;
        /** The deadline row driving this, so the decision does not retire the row producing it. */
        commandId?: string;
        now?: number;
        liveGameGraceMs?: number;
    }): Promise<SeriesResult<SeriesRecord>>;
    /**
     * Charges one game of the confrontation to a participant who is not there, by decision rather
     * than by play.
     *
     * This is the middle rung of the attendance ladder, and it is deliberately NOT expressed as a
     * fake room result: no room ever existed, no `MatchRecord` should claim one did, and
     * {@link recordGameResult} would need a `roomId` to lie about. What it writes instead is a
     * finished game with no room and an explicit reason, so the ledger says what happened.
     *
     * `commandId` is the deadline row that ordered the loss. The synthetic game's primary key is
     * derived from it, so a command executed twice — a lapsed lease, two instances overlapping
     * during a deploy — inserts the same row twice and adds one win, not two. That derivation is
     * the whole idempotency story here; without it, retrying a no-show penalty would silently
     * hand out the match.
     *
     * The series is created if the confrontation never started one, because a player who never
     * arrived never triggered presence. A live authorization for the game being lost is voided:
     * whoever holds it must not be able to walk into a room for a game already decided.
     */
    recordAdministrativeGameLoss(input: AdministrativeCommand & {
        loserAccountId: string;
        commandId: string;
    }): Promise<SeriesResult<SeriesRecord>>;
    /**
     * Ends the whole confrontation by decision: a match loss for an absentee, a double no-show, or a
     * pause for an organizer when neither outcome is the server's to invent.
     *
     * Idempotent by the same rule as every other resolution path — a series already closed is
     * returned untouched, so the outcome recorded first is the one that stands.
     */
    resolveSeriesAdministratively(input: AdministrativeCommand & {
        outcome: {
            status: SeriesStatus;
            officialResult: SeriesOfficialResult | null;
        };
    }): Promise<SeriesResult<SeriesRecord>>;
    /**
     * The judge's door, and the ONLY writer that may overrule a confrontation the server already
     * closed. Used exclusively by `src/tournaments/arbitration`.
     *
     * Every other resolution path treats {@link CLOSED_SERIES_STATUSES} as terminal and returns the
     * series untouched, which is correct for machines: a scheduler that retries a lapsed lease must
     * not re-decide anything. But it also made `needs_organizer_decision` a dead end — a series parked
     * for a judge could not be un-parked by anyone, so its round could never close. This is the way
     * out, and it is deliberately narrow:
     *
     *  - `mode: "decide"` settles a confrontation that is NOT yet decided — parked, still playing, or
     *    timed out — and refuses one already `resolved`. That is `decideSeries` and `concedeMatch`.
     *  - `mode: "correct"` replaces the official result of a series that IS `resolved`. That is
     *    `correctResult`, and its far harsher precondition — the round must still be open — is the
     *    caller's to enforce, because only the caller can see the round.
     *
     * The outcome is always terminal: this never re-opens play. That is what makes the attendance
     * ladder safe across an arbitration decision — {@link closeSeries} retires every deadline still
     * watching the match, so no rung can fire a penalty at a confrontation a judge already settled,
     * and no second ladder is ever needed (nor could one be inserted, since `UNIQUE (kind,
     * subject_id)` is per match for the life of the event).
     *
     * `audit` runs inside this transaction. An audit row that could outlive a rolled-back decision
     * would describe something that never happened, so the ledger write is not left to the caller.
     */
    overrideResolution(input: {
        tournamentId: string;
        matchId: string;
        mode: "decide" | "correct";
        outcome: {
            officialResult: SeriesOfficialResult;
        };
        reason: string;
        winsRequired: number;
        seriesDurationMs: number | null;
        commandId: string;
        now?: number;
        /**
         * The score the corrected result should carry. Only consulted in `correct` mode; see
         * {@link coherentWins} for what is written when the caller does not supply one.
         */
        correctedWins?: [number, number];
        audit?: (client: PoolClient, before: SeriesRecord, after: SeriesRecord) => Promise<void>;
    }): Promise<SeriesResult<SeriesRecord>>;
    series(seriesId: string): Promise<SeriesRecord | undefined>;
    seriesForMatch(matchId: string): Promise<SeriesRecord | undefined>;
    /** Presence and series state for one match, without asserting presence. */
    presence(matchId: string): Promise<MatchPresence | undefined>;
    /** Every match of a tournament as the wire shape the detail view renders. */
    scoreViews(tournamentId: string): Promise<SeriesScoreView[]>;
    /**
     * Starts the confrontation's clock, and — in the same transaction — queues the deadline that
     * will stop it.
     *
     * The enqueue lives here rather than in the caller because the two writes have to commit
     * together. A series row whose deadline was never queued is a confrontation that runs for ever
     * with nothing watching it, and a queued deadline for a series that rolled back is a command
     * pointed at nothing. Neither is recoverable after the fact, so neither is left to a caller to
     * remember. An untimed format queues nothing, because it has no instant to queue.
     */
    private createSeries;
    /**
     * The confrontation's series, created if presence never started one.
     *
     * An administrative decision has to attach to a series row, because the series IS the record of
     * a confrontation's outcome. A double no-show has no presence to have created one, so this is
     * where it comes from; its clock starts at the moment of the decision, which is the only instant
     * the confrontation can be said to have begun at all.
     */
    private ensureSeries;
    /**
     * The game an authorization may be issued for: the one still open, or a freshly allocated next
     * slot.
     *
     * The budget counts DECISIVE games only — the ones that produced a win. A best-of-N is settled by
     * at most `2N-1` of those, and once they are spent the score cannot change, so the deadline
     * resolves the series on the score as it stands.
     *
     * A drawn or voided game does not spend the budget, because it decided nothing: it is replayed.
     * Counting it would strand an untimed series — 1-1 with game 3 drawn has no clock to resolve it
     * and would sit in `playing` for ever with nothing left to authorize. `game_index` is therefore
     * the sequence number of games actually played, and exceeds 3 exactly when games were drawn or
     * voided. A timed series is bounded by its clock; an untimed one is bounded only by the players
     * eventually deciding a game, which is the same open-endedness a drawn match has always had.
     */
    private nextGame;
    /**
     * Closes every game still open, and voids the authorizations that could still open a room for
     * one.
     *
     * Voiding the game alone is not enough: an authorization already issued is a live right to enter
     * a room, and a decision taken away from the table has to reach it. Expiring the token is how —
     * validation already refuses anything whose expiry has passed, so there is no second rejection
     * path to keep in step with this one.
     */
    private voidOpenGames;
    /**
     * Ends the confrontation, and retires the deadlines that were watching it.
     *
     * A decided confrontation has nothing left to wake up for: its shared clock cannot expire into
     * anything, and the attendance rung after it has nobody left to penalise. Retiring both in the
     * same transaction is what keeps the queue's log honest — every row that fires afterwards means
     * something, instead of a stream of no-ops nobody reads. Correctness never depended on it, since
     * every command re-checks, but a monitorable queue does.
     */
    private closeSeries;
    private isTournamentCancelled;
    private reread;
    private seriesIdForGame;
    /** One series' mutations, serialized in this process and in one database transaction. */
    private mutate;
}
type AuthorizationRow = {
    token_hash: string;
    game_id: string;
    account_id: string | null;
    participant_id: string | null;
    expires_at: string | number;
    consumed_at: string | number | null;
    consumed_room_id: string | null;
};
/** The seats nobody is sitting at: not marked present, and not present by definition. */
export declare function absentSeats(presentAt: readonly (number | null)[], alwaysPresentSeats?: readonly (0 | 1)[]): (0 | 1)[];
export {};
//# sourceMappingURL=SeriesStore.d.ts.map
import type { TournamentRoundStartMode } from "@aegis/shared/tournaments/TournamentRoundStartMode";
import type { TournamentOwnDeck } from "@aegis/shared/tournaments/TournamentOwnDeck";
import type { BotStyle } from "@aegis/shared/bot/BotStyle";
import type { ParticipantKind, ParticipantView, RegistrationStatus, TournamentBanlistCard } from "@aegis/shared";
import type { PoolClient } from "pg";
import type { AccountStore } from "../../accounts/AccountStore.js";
import { type DeckViolation } from "./deckLegality.js";
type OwnDeckParams = {
    tournamentId: string;
    accountId: string;
};
type ChangeDeckParams = OwnDeckParams & {
    savedDeckId: string;
    now?: number;
};
type SetRoundStartModeParams = OwnDeckParams & {
    mode: TournamentRoundStartMode;
};
export type ParticipantDeckSnapshot = {
    deckId: string | null;
    name: string;
    mainDeck: string[];
    eggDeck: string[];
    mainDeckArts?: string[];
    eggDeckArts?: string[];
    revision: number;
};
export type ParticipantRecord = {
    id: string;
    tournamentId: string;
    kind: ParticipantKind;
    accountId: string | null;
    displayName: string;
    status: RegistrationStatus;
    seed: number | null;
    savedDeckId: string | null;
    deckSnapshot: ParticipantDeckSnapshot | null;
    deckVersion: string | null;
    createdAt: number;
    checkedInAt: number | null;
    droppedAt: number | null;
    botStyle: BotStyle | null;
};
export type TournamentWindows = {
    registrationClosesAt: number | null;
    checkInOpensAt: number | null;
    checkInClosesAt: number | null;
};
export type ParticipantFailure = "tournament_not_found" | "registration_closed" | "tournament_full" | "already_registered" | "disqualified" | "deck_not_found" | "deck_illegal" | "not_registered" | "check_in_not_open" | "check_in_closed" | "already_checked_in" | "already_dropped" | "incorrect_password";
export type ParticipantResult<T> = {
    ok: true;
    value: T;
} | {
    ok: false;
    reason: ParticipantFailure;
    violations?: DeckViolation[];
};
/** A schedule whose parts contradict each other; see {@link ParticipantStore.windowOrderError}. */
export declare class WindowOrderError extends Error {
}
export type ReleaseTournamentLock = () => void;
export type AcquireTournamentLock = (tournamentId: string) => Promise<ReleaseTournamentLock>;
/**
 * Serializes the mutations that contend for one tournament's capacity, so two requests handled by
 * the same process cannot both read "one slot left" before either writes.
 *
 * This is the in-process half of the guarantee. The cross-process half is the `FOR UPDATE` the
 * transactions take on the tournament row, which is what keeps two API containers honest against
 * one database. Both are needed: the row lock alone is what production relies on, and the seam is
 * what a test can actually observe, since pg-mem has no row locks at all.
 */
export declare function inProcessTournamentLock(): AcquireTournamentLock;
/**
 * Participants, check-in and the frozen competitive deck.
 *
 * The record a tournament is judged by is `deck_snapshot`: a copy of the saved deck's contents
 * taken when check-in closes. Editing the saved deck afterwards is a normal thing for a player to
 * do between events and must never reach back into a tournament already under way, so nothing
 * after the freeze reads `saved_decks` again.
 *
 * Shares the AccountStore's pool and migration run rather than opening its own.
 */
export declare class ParticipantStore {
    private readonly accounts;
    private readonly acquireLock;
    constructor(accounts: AccountStore, acquireLock?: AcquireTournamentLock);
    /** The shared connection pool, so a lifecycle caller can append its audit row without a second one. */
    get pool(): import("pg").Pool;
    participants(tournamentId: string): Promise<ParticipantRecord[]>;
    setRoundStartMode(input: SetRoundStartModeParams): Promise<boolean>;
    getOwnDeck({ tournamentId, accountId }: OwnDeckParams): Promise<TournamentOwnDeck | null>;
    changeDeck(input: ChangeDeckParams): Promise<ParticipantResult<ParticipantRecord>>;
    participantViews(tournamentId: string): Promise<ParticipantView[]>;
    windows(tournamentId: string): Promise<TournamentWindows | undefined>;
    static windowOrderError(windows: TournamentWindows): string | undefined;
    setWindows(tournamentId: string, windows: Partial<TournamentWindows>): Promise<boolean>;
    /**
     * The banlist the tournament froze at creation. The column is owned by a parallel slice, so a
     * database that has not got it yet must read as "no restrictions" rather than failing
     * registration — but only for that one reason. Every other failure propagates: a connection
     * blip must not quietly run a competitive event with the banlist switched off.
     *
     * Absence is decided by asking the catalog first, not by letting the query fail, because inside
     * a transaction a failed statement poisons everything after it.
     */
    banlistCards(tournamentId: string): Promise<TournamentBanlistCard[]>;
    private readBanlist;
    isOrganizer(tournamentId: string, accountId: string): Promise<boolean>;
    canArbitrate(tournamentId: string, accountId: string): Promise<boolean>;
    register(input: {
        tournamentId: string;
        accountId: string;
        savedDeckId: string;
        password?: unknown;
        now?: number;
    }): Promise<ParticipantResult<ParticipantRecord>>;
    checkIn(input: {
        tournamentId: string;
        accountId: string;
        now?: number;
    }): Promise<ParticipantResult<ParticipantRecord>>;
    drop(input: {
        tournamentId: string;
        accountId: string;
        now?: number;
    }): Promise<ParticipantResult<ParticipantRecord>>;
    /**
     * Locks the field: everyone who checked in becomes `active` with their deck copied into
     * `deck_snapshot`, and everyone who did not becomes `dropped` as a no-show. A deck that has been
     * edited into an illegal state since registration is snapshotted anyway and the entrant is
     * `disqualified` — the record of what they actually brought is the evidence for that call, so it
     * is kept rather than discarded.
     *
     * Everything happens inside one transaction that opens by locking the tournament row: the
     * participant list, each entrant's saved deck and the banlist are all read under that lock, and
     * every write restates the status it expected to find. Reading any of it beforehand would let a
     * drop or a registration landing on another container in the gap either be undone — a dropped
     * player resurrected as `active` — or be missed, leaving a `registered` ghost in a field that is
     * supposed to be closed.
     */
    closeCheckIn(input: {
        tournamentId: string;
        now?: number;
    }): Promise<ParticipantResult<ParticipantRecord[]>>;
    private dropNoShow;
    private freezeDeck;
    /**
     * Ends a tournament that will not run, and records WHY in the audit trail.
     *
     * A cancelled event has to be a state anybody can read, not the absence of one: `status` is what
     * `register`, `checkIn` and `closeCheckIn` all gate on, and none of them lists `cancelled`, so
     * writing it here is what makes every one of those paths refuse afterwards. Leaving the
     * tournament in `registration` instead would let the next request re-enter it and, worse, let a
     * later close bot-fill an event that was cancelled precisely because it had too few people.
     *
     * Idempotent and one-way: an event already cancelled reports success and changes nothing, and one
     * already `finished` is never dragged backwards.
     */
    cancelTournament(input: {
        tournamentId: string;
        reason: string;
        now?: number;
        /**
         * Writes the audit row, inside this transaction. Passed by the arbitration layer, which owns the
         * ledger; the doc-comment above has always promised a trail and, until that layer existed,
         * `reason` was only echoed back to the caller and persisted nowhere.
         */
        audit?: (client: PoolClient, before: {
            status: string;
        }) => Promise<void>;
    }): Promise<ParticipantResult<{
        status: "cancelled";
        reason: string;
        alreadyApplied: boolean;
        voidedRoomIds: string[];
    }>>;
    /**
     * Throws one entrant out of the event.
     *
     * The status is what enforces it everywhere else, which is why this is a one-line write and not a
     * subsystem: `register` refuses a `disqualified` account by name (see {@link register}), the Swiss
     * roster only reads entrants who are `active`, and the bracket's `activeParticipants` does the
     * same. A disqualification therefore excludes the player from every future pairing without any
     * pairing code learning the word.
     *
     * What it deliberately does NOT do is touch the result ledger. Rows already written are the record
     * of confrontations that really happened, and their opponents' tiebreakers depend on them; a DQ
     * removes a player from the future, never from the past. Resolving their open confrontation is the
     * arbitration layer's job, because only it knows what the opponent should be awarded.
     *
     * Idempotent: an entrant already disqualified is returned unchanged.
     */
    disqualify(input: {
        tournamentId: string;
        participantId: string;
        now?: number;
        audit?: (client: PoolClient, before: ParticipantRecord, after: ParticipantRecord) => Promise<void>;
    }): Promise<ParticipantResult<{
        participant: ParticipantRecord;
        alreadyApplied: boolean;
    }>>;
    /** One tournament's mutations, serialized in this process and in one database transaction. */
    private mutate;
    private withLock;
    private transaction;
    private lockParticipant;
    private readParticipant;
    private occupiedSlots;
    /**
     * Reads one saved deck through the caller's client, so a freeze can see it under the same lock
     * and transaction as the participant row it is about to write.
     */
    private savedDeck;
    private displayName;
}
export {};
//# sourceMappingURL=ParticipantStore.d.ts.map
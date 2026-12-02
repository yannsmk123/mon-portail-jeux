import type { AccountStore } from "../../accounts/AccountStore.js";
import type { BotOptions } from "../../bot/BotPlayer.js";
import { type BotProfileName } from "../../bot/profiles.js";
import type { SeriesRecord, SeriesStore } from "../series/index.js";
/**
 * The part of a room this driver needs. Deliberately tiny: the driver has no business knowing what
 * else `AegisRoom` can do, and a test can stand up a real room without a matchmaker behind it.
 */
export interface BotSeatableRoom {
    readonly roomId: string;
    seatTournamentBot(input: {
        gameId: string;
        authorizationToken: string;
        botOptions?: BotOptions;
    }): Promise<boolean>;
}
/**
 * How the driver gets hold of the room a game is played in.
 *
 * Production resolves this through the Colyseus matchmaker and the live room registry
 * (`colyseusBotRoomGateway`); tests construct rooms directly. Either way the contract is the same:
 * hand back the room already bound to this game, or make one, or report that neither is possible.
 */
export interface BotRoomGateway {
    roomForGame(input: {
        gameId: string;
        tournamentId: string;
    }): Promise<BotSeatableRoom | undefined>;
}
export type BotDriveOutcome = 
/** The confrontation has an outcome; `series` carries it. */
{
    kind: "resolved";
    series: SeriesRecord;
}
/** No seat in this match belongs to a bot, so there is nothing to drive. */
 | {
    kind: "no_bot_seat";
}
/** The bot is present and waiting; the human has not arrived yet. */
 | {
    kind: "waiting_for_opponent";
}
/** A game is under way, or has just been opened. Nothing more to do until it finishes. */
 | {
    kind: "playing" | "seated";
    series: SeriesRecord;
}
/** Gave up before the confrontation resolved. Never an outcome — only a reason to look. */
 | {
    kind: "abandoned";
    reason: string;
};
export type BotSeat = {
    seat: 0 | 1;
    participantId: string;
    profile: BotProfileName;
};
export interface BotMatchDriverOptions {
    /** Passed to every seated bot. Tests replace the think delay; production leaves it alone. */
    botOptions?: Omit<BotOptions, "profile">;
    /** How long to wait between polls of the persisted state. */
    pollIntervalMs?: number;
    /** Upper bound on polls, so a confrontation that never progresses ends as `abandoned`. */
    maxPolls?: number;
    /** Seam for the wait, so a test does not spend real seconds on it. */
    sleep?: (ms: number) => Promise<void>;
}
/**
 * Plays a bot's side of a tournament confrontation, from presence to the last game.
 *
 * The driver is the only thing in the system that acts on a bot's behalf, and it acts entirely
 * through the same doors a person goes through: it marks the bot present, asks the series module
 * for an authorization for exactly the next game, and redeems that authorization to take a seat.
 * There is no bypass anywhere in it — take the series module away and the driver can do nothing.
 *
 * It handles both shapes a bot-involved confrontation takes:
 *
 *  - **Human versus bot** — the person joins through the ordinary Colyseus flow, and the bot takes
 *    the other seat of the same room. The room starts once both seats are filled.
 *  - **Bot versus bot** — both seats are driven here and the confrontation runs unattended, with no
 *    client connected at any point.
 *
 * Everything it does is idempotent against the persisted state, so a driver restarted mid-series
 * picks the confrontation up where it was rather than replaying it: presence is
 * first-arrival-wins, an authorization only ever names the next unfinished game, and a game already
 * bound to a room is re-entered rather than re-created.
 */
export declare class BotMatchDriver {
    private readonly accounts;
    private readonly series;
    private readonly gateway;
    private readonly options;
    private readonly pollIntervalMs;
    private readonly maxPolls;
    private readonly sleep;
    constructor(accounts: AccountStore, series: SeriesStore, gateway: BotRoomGateway, options?: BotMatchDriverOptions);
    /** Which seats of a match are bots, and which personality each plays. */
    botSeats(matchId: string): Promise<BotSeat[]>;
    /**
     * Drives every bot seat of one confrontation until the series resolves.
     *
     * `winsRequired` and `seriesDurationMs` come from the tournament's frozen rules snapshot and are
     * the caller's to choose, exactly as they are for a human marking themselves present: which of
     * the swiss / top-cut / final clocks applies is phase context this module does not own.
     */
    driveMatch(input: {
        tournamentId: string;
        matchId: string;
        winsRequired: number;
        seriesDurationMs: number | null;
        /** Give up instead of waiting when the opponent is not present yet. */
        waitForOpponent?: boolean;
    }): Promise<BotDriveOutcome>;
    /**
     * Takes the confrontation ONE step forward and returns, without waiting for anything.
     *
     * This is what a sweep calls. A tick of the deadline worker must not sit inside a bot's game — a
     * best-of-three between two bots is minutes of play — so the sweep nudges each bot-involved
     * match and comes back on the next tick to nudge it again. All the state that matters is
     * persisted, so "where were we" is a question the database answers rather than a loop's local
     * variables.
     *
     * `seats` is accepted so a caller that already read them does not read them twice.
     */
    advanceMatch(input: {
        tournamentId: string;
        matchId: string;
        winsRequired: number;
        seriesDurationMs: number | null;
    }, knownSeats?: readonly BotSeat[]): Promise<BotDriveOutcome>;
    private markBotsPresent;
    /**
     * Puts every bot seat into the series' next game.
     *
     * The room is resolved once and shared, because both seats of one game must be the same room —
     * that is exactly what the game's unique room binding enforces, and asking the gateway per seat
     * would just discover the same room twice.
     */
    private openNextGame;
}
//# sourceMappingURL=BotMatchDriver.d.ts.map
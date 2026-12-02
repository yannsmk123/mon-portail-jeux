import { type GameState, type Seat, type MatchTimerOptions } from "@aegis/shared";
/**
 * The furthest ahead a seat's presentation timeline may run. Honest play never comes near
 * it: it takes a minute of animation queued faster than it plays. It stops a client that
 * fires actions far faster than anyone can watch them from banking unlimited free time.
 */
export declare const PRESENTATION_BACKLOG_MAX_MS = 60000;
/**
 * Which bank the deciding seat draws on:
 * - `match`: the match clock.
 * - `mulligan`: the seat's own mulligan window, which never touches the match clock.
 * - `frozen`: nothing runs, because the deciding seat's opponent is disconnected.
 */
export type ClockMode = "match" | "mulligan" | "frozen";
export interface ClockExpiry {
    seat: Seat;
    clock: Exclude<ClockMode, "frozen">;
}
/**
 * Server monotonic-time accounting.
 *
 * Each seat has its own presentation timeline, `presentEnd`: when that seat's screen
 * finishes the batches sent so far, at the seat's own Effect speed. A seat asked to act is
 * charged from `max(now, presentEnd[seat])`, so it never pays for animations still playing.
 * The server computes the timeline from the shared animation table; the client reports
 * nothing but its speed.
 */
export declare class MatchClock {
    private state;
    private readonly inactivityEnabled;
    private remaining;
    private mulliganRemaining;
    private lastTime;
    private running;
    private presentEnd;
    private lastTurn;
    private bonusTurn;
    private inactivityRemaining;
    private inactivityKey;
    private bonusGranted;
    constructor(state: GameState, options: Partial<MatchTimerOptions>, privateRoom: boolean, now: number, inactivityEnabled?: boolean);
    /** Charge the previous owner before changing turns/owners or accepting a late answer. */
    rebindAfterRollback(state: GameState, previous: GameState, now: number): void;
    update(now: number, inputSeat: Seat | undefined, mode?: ClockMode, inputKey?: string): ClockExpiry | undefined;
    resetInactivity(): void;
    /**
     * Combo time: an effect asked `seat` to decide something. Adds a few seconds to its match
     * clock, up to a per-turn ceiling, so a long chain of effects does not drain the bank.
     */
    grantDecisionBonus(seat: Seat): void;
    /** Feedback #39: a confirmed card play or digivolution earns the same bounded combo time. */
    grantCardBonus(seat: Seat): void;
    private grantComboBonus;
    /** Each seat's screen plays the batch that just closed, after what it still has queued. */
    presentBatch(now: number, durationMs: readonly [number, number]): void;
    /** A reconnecting client catches up without replaying, so its screen is current now. */
    resetPresentation(seat: Seat, now: number): void;
    private bank;
    /** Adds up to `ms` to the seat's match clock without passing its starting reserve. */
    private addTime;
    private publish;
}
//# sourceMappingURL=MatchClock.d.ts.map
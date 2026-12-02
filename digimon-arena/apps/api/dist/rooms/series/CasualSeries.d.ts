import type { Delayed } from "colyseus";
import type { RematchMode } from "@aegis/shared/protocol/RematchMode";
import { type GameState, type MatchBestOf, type Seat, type SeriesSeatMessage } from "@aegis/shared";
import { type SeriesRecord, type SeriesSeat } from "./SeriesDirectory.js";
import { type GameResult } from "./seriesRules.js";
/** What the room passes to `matchMaker.createRoom` for the series' next game. */
export interface SeriesContinuationOptions {
    seriesId: string;
    seriesNonce: string;
}
/** The room as the series sees it. Kept narrow so the room's own rules stay out of here. */
export interface SeriesRoomPort {
    readonly state: GameState;
    readonly roomName: string;
    setTimeout(run: () => void, ms: number): Delayed;
    setInterval(run: () => void, ms: number): Delayed;
    /** What seat `seat` played this game with, minus the token the series mints for it. */
    seatSnapshot(seat: Seat): Omit<SeriesSeat, "token"> | undefined;
    resolveDeckChoice(choice: unknown): SeriesSeatDeck | undefined;
    sendToSeat(seat: Seat, message: SeriesSeatMessage): void;
    createNextRoom(options: SeriesContinuationOptions): Promise<string>;
    logError(...data: unknown[]): void;
}
export interface SeriesSettings {
    bestOf: MatchBestOf;
    allowRollback?: boolean;
    matchTimer: boolean;
    timerStartSeconds: number;
    unlimited?: boolean;
    format?: import("@aegis/shared").DeckFormat;
    roomCode?: string;
    spectatorCode?: string;
}
export type SeriesSeatDeck = Pick<SeriesSeat, "deck" | "deckId" | "deckName" | "community">;
export interface RematchOpening {
    chooser: Seat;
    results: GameResult[];
    mode: RematchMode;
}
/**
 * One game's share of a casual best-of-three, owned by that game's room.
 *
 * The room still runs exactly one game. This object scores it, runs the loser's turn-order
 * choice, opens the next room, and decides when a departure forfeits the whole series. Everything
 * the players see is mirrored into `state.series`; the record in the {@link seriesDirectory} is
 * how the next room, possibly on another process, picks the series up.
 */
export declare class CasualSeries {
    private readonly port;
    private record;
    private readonly id;
    private readonly settings;
    private readonly results;
    private choiceTimeout;
    private choiceTicker;
    private arrivalTimeout;
    private readonly arrived;
    /** Who went first in this room's game; the seed decides it in game 1. */
    private firstSeat;
    private continued;
    private constructor();
    /** Game 1. Nothing is stored until the game ends, because only then are both seats known. */
    static begin(port: SeriesRoomPort, settings: SeriesSettings): CasualSeries;
    /**
     * The record behind a create request for a later game. Checked before the room builds anything,
     * so a forged or stale request leaves nothing behind; `undefined` refuses it.
     */
    static loadContinuation(roomName: string, options: Partial<SeriesContinuationOptions>): Promise<SeriesRecord | undefined>;
    static rematch(port: SeriesRoomPort, settings: SeriesSettings, opening: RematchOpening): CasualSeries;
    /** A later game, opened by the previous game's room from a record {@link loadContinuation} accepted. */
    static continueFrom(port: SeriesRoomPort, record: SeriesRecord): CasualSeries;
    /** Set only in a later game: the room seats a joiner by token instead of by arrival order. */
    get continuation(): SeriesRecord | undefined;
    get fixedFirstSeat(): Seat | undefined;
    get over(): boolean;
    /** Whether a seat leaving now is the planned hop to the next game rather than a departure. */
    get hopping(): boolean;
    seatForToken(token: unknown): Seat | undefined;
    noteFirstSeat(seat: Seat): void;
    /** A continuation seat is in its room; once both are, nobody forfeits by absence. */
    noteArrival(seat: Seat): void;
    /** Re-sends the seat's token to a client that reconnected between games. */
    resendSeat(seat: Seat): void;
    /**
     * Scores the game that just ended. Synchronous, so the room knows whether the series is over
     * before it decides what to reveal; the store and the next room follow asynchronously.
     */
    recordGame(result: GameResult, departedSeat: Seat | undefined): void;
    handleMessage(seat: Seat, payload: unknown, gameStarted: boolean): void;
    /**
     * A seat is gone for good: it left on purpose, or its reconnection grace ran out. Between games,
     * and before a later game has started, that forfeits the series. During a game the room's own
     * concession already ended the game, and {@link recordGame} forfeits the series from there.
     */
    departed(seat: Seat, gameStarted: boolean): void;
    dispose(): void;
    private beginDeckSelection;
    private chooseDeck;
    private beginChoosing;
    private startCountdown;
    private chooseTurnOrder;
    private startNextGame;
    private openNextRoom;
    private armArrivalDeadline;
    /** Game 1's seats, captured when it ends: the tokens are minted once and kept for the series. */
    private ensureRecord;
    private finish;
    private clearChoice;
}
//# sourceMappingURL=CasualSeries.d.ts.map
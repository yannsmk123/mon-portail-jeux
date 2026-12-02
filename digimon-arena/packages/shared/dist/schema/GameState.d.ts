import { ManualCombatStage } from "#shared/manual/ManualCombatStage";
import { GameMode } from "#shared/manual/GameMode";
import { Schema, ArraySchema } from "@colyseus/schema";
import { PlayerState } from "./PlayerState.js";
import { Phase } from "./enums.js";
import type { Seat } from "./enums.js";
import { RematchStatus } from "#shared/protocol/RematchStatus";
import type { RematchMode } from "#shared/protocol/RematchMode";
import { GuestApproval } from "#shared/protocol/GuestApproval";
/** View tag for decision details that are private to the responding seat. */
export declare const PRIVATE_DECISION_VIEW_TAG = 2;
/**
 * An open request for player input raised by the effect engine. While set, only a
 * matching respondDecision (or surrender) intent is accepted (see API-CONTRACT
 * intent validation contract).
 */
export declare class PendingDecision extends Schema {
    decisionId: string;
    seat: Seat;
    kind: string;
    promptText: string;
    payloadJson: string;
}
/** The five combat prompt windows the engine can park an attack on. */
export type CombatWindowKind = "block" | "counter" | "alliance" | "evade" | "barrier";
/**
 * The combat prompt window currently awaiting an answer, mirrored into synchronized state.
 *
 * The matching `blockWindowOpened` / `counterWindowOpened` / `alliancePrompt` / `evadePrompt` /
 * `barrierPrompt` events still carry the window for the presentation queue, but a channel
 * message sent while a socket is down is never redelivered — so the fact that a window is open
 * lives here, exactly like {@link PendingDecision}, and survives a reconnect's state sync.
 */
export declare class CombatWindow extends Schema {
    kind: CombatWindowKind;
    seat: Seat;
    /** Block / Counter: the attacking permanent. Empty for the keyword prompts. */
    attackerPermanentId: string;
    /** Alliance / Evade / Barrier: the permanent the prompt is about. Empty otherwise. */
    permanentId: string;
    /** Block: eligible blockers. Alliance: eligible allies. Empty otherwise. */
    eligiblePermanentIds: ArraySchema<string>;
    /** Counter: the eligible `{ instanceId, effectKey, description }` entries, JSON-encoded. */
    eligibleCountersJson: string;
    /** ＜Collision＞: the block is compulsory, so declining is not offered. */
    mustBlock: boolean;
}
/** Stable identity of an open combat window, shared by the server mirror and the client. */
export declare function combatWindowKey(window: {
    kind: string;
    attackerPermanentId: string;
    permanentId: string;
}): string;
export type SeriesPhase = "playing" | "deckSelection" | "choosing" | "starting" | "over";
export type SeriesEndReason = "" | "won" | "forfeit" | "draw" | "aborted";
/**
 * The best-of-three this game belongs to, as both seats and spectators see it. A single-game room
 * keeps the defaults (`bestOf` 1) and nothing reads the rest.
 *
 * `phase` walks `playing` → `choosing` (the last game's loser picks who goes first) → `starting`
 * (the next room exists at `nextRoomId`) → `playing` in that room, until one seat has enough wins
 * and it is `over`.
 */
export declare class SeriesState extends Schema {
    bestOf: number;
    gameNumber: number;
    wins0: number;
    wins1: number;
    /** One entry per finished game: the winning seat, or -1 for a draw. */
    results: ArraySchema<number>;
    phase: SeriesPhase;
    /** Who picks the next game's turn order while `choosing`; -1 otherwise. */
    chooserSeat: number;
    choiceSecondsLeft: number;
    /** Who goes first in the next game, once known. */
    nextFirstSeat: number;
    nextRoomId: string;
    /** -1 while the series runs, and for a drawn series. */
    winnerSeat: number;
    endReason: SeriesEndReason;
    rematchStatus: RematchStatus;
    rematchOfferSeat: number;
    rematchMode: RematchMode | "";
    deckReady0: boolean;
    deckReady1: boolean;
    deckChanged0: boolean;
    deckChanged1: boolean;
}
/**
 * Top-level synchronized object. Holds the shared memory gauge, the turn/phase
 * cursor, both players, and the current pending decision (if any). Mirrors
 * documented behavior.
 */
export declare class ManualTable extends Schema {
    revision: number;
    history: ArraySchema<string>;
    undoRequester: number;
    canUndo: boolean;
    resultRequester: number;
    proposedWinner: number;
    revealedJson: string;
    turnPhase: Phase;
    combatStage: ManualCombatStage;
    attackerSeat: number;
    attackerPermanentId: string;
    attackTargetPermanentId: string;
    blockerPermanentId: string;
    signalSeat: number;
    signalPermanentId: string;
    signalInstanceId: string;
    signalCardId: string;
    signalArtId: string;
    signalTargetPermanentId: string;
    signalTargetSeat: number;
    signalRevision: number;
    restartRequester: number;
    restartFirstSeat: number;
    restartCount: number;
    canHatch: boolean;
    canMoveFromBreeding: boolean;
}
export declare class GameState extends Schema {
    matchLogId: string;
    matchId: string;
    roomCode: string;
    phase: Phase;
    turnCount: number;
    turnSeat: Seat;
    isFirstPlayersFirstTurn: boolean;
    memory: number;
    players: ArraySchema<PlayerState>;
    pendingDecision?: PendingDecision;
    combatWindow?: CombatWindow;
    /**
     * Revision of this state, incremented once per closed batch of events (see
     * SequencedServerEvent). It pairs a patch with the batch whose mutations it carries,
     * so the client can narrate a batch over the board that batch produced.
     */
    stateVersion: number;
    /** Public, server-owned clock snapshots; -1 means both clocks are paused. */
    matchTimer: boolean;
    timerStartSeconds: number;
    timerRefillSeconds: number;
    timerRemaining0: number;
    timerRemaining1: number;
    timerActiveSeat: number;
    inactivitySeat: number;
    inactivityRemainingSeconds: number;
    /** Each seat's own mulligan window; it is separate from the match clock. */
    mulliganTimerRemaining0: number;
    mulliganTimerRemaining1: number;
    gameOver: boolean;
    winnerSeat: number;
    spectatorCode: string;
    series: SeriesState;
    /** Authoritative banlist choice, including after reconnect. Append to preserve field indexes. */
    unlimited: boolean;
    format: string;
    allowRollback: boolean;
    rollbackRevision: number;
    rollbackRequestId: string;
    rollbackRequesterSeat: number;
    rollbackKind: string;
    rollbackBusy: boolean;
    canUndoAction: boolean;
    canRollbackTurn: boolean;
    undoActionSeat: number;
    rollbackTurnSeat: number;
    rankedDeadlineAt: number;
    rankedRemainingSeconds: number;
    rankedOvertimeTurn: number;
    gameMode: GameMode;
    manual: ManualTable;
    guestApproval: GuestApproval;
}
//# sourceMappingURL=GameState.d.ts.map
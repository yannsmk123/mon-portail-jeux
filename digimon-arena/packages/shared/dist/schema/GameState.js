var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { ManualCombatStage } from "#shared/manual/ManualCombatStage";
import { GameMode } from "#shared/manual/GameMode";
import { Schema, ArraySchema, type, view } from "@colyseus/schema";
import { PlayerState } from "./PlayerState.js";
import { Phase } from "./enums.js";
import { RematchStatus } from "#shared/protocol/RematchStatus";
import { GuestApproval } from "#shared/protocol/GuestApproval";
import { MATCH_TIMER_START_SECONDS } from "#shared/matchTimer";
/** View tag for decision details that are private to the responding seat. */
export const PRIVATE_DECISION_VIEW_TAG = 2;
/**
 * An open request for player input raised by the effect engine. While set, only a
 * matching respondDecision (or surrender) intent is accepted (see API-CONTRACT
 * intent validation contract).
 */
export class PendingDecision extends Schema {
    constructor() {
        super(...arguments);
        this.promptText = "";
        // Candidate identities can expose private hand/deck/security information. The server view
        // unlocks this field only for `seat`; opponents still receive the public waiting metadata.
        this.payloadJson = "";
    }
}
__decorate([
    type("string")
], PendingDecision.prototype, "decisionId", void 0);
__decorate([
    type("uint8")
], PendingDecision.prototype, "seat", void 0);
__decorate([
    type("string")
], PendingDecision.prototype, "kind", void 0);
__decorate([
    type("string")
], PendingDecision.prototype, "promptText", void 0);
__decorate([
    view(PRIVATE_DECISION_VIEW_TAG),
    type("string")
], PendingDecision.prototype, "payloadJson", void 0);
/**
 * The combat prompt window currently awaiting an answer, mirrored into synchronized state.
 *
 * The matching `blockWindowOpened` / `counterWindowOpened` / `alliancePrompt` / `evadePrompt` /
 * `barrierPrompt` events still carry the window for the presentation queue, but a channel
 * message sent while a socket is down is never redelivered — so the fact that a window is open
 * lives here, exactly like {@link PendingDecision}, and survives a reconnect's state sync.
 */
export class CombatWindow extends Schema {
    constructor() {
        super(...arguments);
        this.kind = "block";
        /** Block / Counter: the attacking permanent. Empty for the keyword prompts. */
        this.attackerPermanentId = "";
        /** Alliance / Evade / Barrier: the permanent the prompt is about. Empty otherwise. */
        this.permanentId = "";
        /** Block: eligible blockers. Alliance: eligible allies. Empty otherwise. */
        this.eligiblePermanentIds = new ArraySchema();
        /** Counter: the eligible `{ instanceId, effectKey, description }` entries, JSON-encoded. */
        this.eligibleCountersJson = "";
        /** ＜Collision＞: the block is compulsory, so declining is not offered. */
        this.mustBlock = false;
    }
}
__decorate([
    type("string")
], CombatWindow.prototype, "kind", void 0);
__decorate([
    type("uint8")
], CombatWindow.prototype, "seat", void 0);
__decorate([
    type("string")
], CombatWindow.prototype, "attackerPermanentId", void 0);
__decorate([
    type("string")
], CombatWindow.prototype, "permanentId", void 0);
__decorate([
    type(["string"])
], CombatWindow.prototype, "eligiblePermanentIds", void 0);
__decorate([
    view(PRIVATE_DECISION_VIEW_TAG),
    type("string")
], CombatWindow.prototype, "eligibleCountersJson", void 0);
__decorate([
    type("boolean")
], CombatWindow.prototype, "mustBlock", void 0);
/** Stable identity of an open combat window, shared by the server mirror and the client. */
export function combatWindowKey(window) {
    return `${window.kind}:${window.attackerPermanentId || window.permanentId}`;
}
/**
 * The best-of-three this game belongs to, as both seats and spectators see it. A single-game room
 * keeps the defaults (`bestOf` 1) and nothing reads the rest.
 *
 * `phase` walks `playing` → `choosing` (the last game's loser picks who goes first) → `starting`
 * (the next room exists at `nextRoomId`) → `playing` in that room, until one seat has enough wins
 * and it is `over`.
 */
export class SeriesState extends Schema {
    constructor() {
        super(...arguments);
        this.bestOf = 1;
        this.gameNumber = 1;
        this.wins0 = 0;
        this.wins1 = 0;
        /** One entry per finished game: the winning seat, or -1 for a draw. */
        this.results = new ArraySchema();
        this.phase = "playing";
        /** Who picks the next game's turn order while `choosing`; -1 otherwise. */
        this.chooserSeat = -1;
        this.choiceSecondsLeft = 0;
        /** Who goes first in the next game, once known. */
        this.nextFirstSeat = -1;
        this.nextRoomId = "";
        /** -1 while the series runs, and for a drawn series. */
        this.winnerSeat = -1;
        this.endReason = "";
        this.rematchStatus = RematchStatus.NONE.value;
        this.rematchOfferSeat = -1;
        this.rematchMode = "";
        this.deckReady0 = false;
        this.deckReady1 = false;
        this.deckChanged0 = false;
        this.deckChanged1 = false;
    }
}
__decorate([
    type("uint8")
], SeriesState.prototype, "bestOf", void 0);
__decorate([
    type("uint8")
], SeriesState.prototype, "gameNumber", void 0);
__decorate([
    type("uint8")
], SeriesState.prototype, "wins0", void 0);
__decorate([
    type("uint8")
], SeriesState.prototype, "wins1", void 0);
__decorate([
    type(["int8"])
], SeriesState.prototype, "results", void 0);
__decorate([
    type("string")
], SeriesState.prototype, "phase", void 0);
__decorate([
    type("int8")
], SeriesState.prototype, "chooserSeat", void 0);
__decorate([
    type("uint8")
], SeriesState.prototype, "choiceSecondsLeft", void 0);
__decorate([
    type("int8")
], SeriesState.prototype, "nextFirstSeat", void 0);
__decorate([
    type("string")
], SeriesState.prototype, "nextRoomId", void 0);
__decorate([
    type("int8")
], SeriesState.prototype, "winnerSeat", void 0);
__decorate([
    type("string")
], SeriesState.prototype, "endReason", void 0);
__decorate([
    type("string")
], SeriesState.prototype, "rematchStatus", void 0);
__decorate([
    type("int8")
], SeriesState.prototype, "rematchOfferSeat", void 0);
__decorate([
    type("string")
], SeriesState.prototype, "rematchMode", void 0);
__decorate([
    type("boolean")
], SeriesState.prototype, "deckReady0", void 0);
__decorate([
    type("boolean")
], SeriesState.prototype, "deckReady1", void 0);
__decorate([
    type("boolean")
], SeriesState.prototype, "deckChanged0", void 0);
__decorate([
    type("boolean")
], SeriesState.prototype, "deckChanged1", void 0);
/**
 * Top-level synchronized object. Holds the shared memory gauge, the turn/phase
 * cursor, both players, and the current pending decision (if any). Mirrors
 * documented behavior.
 */
export class ManualTable extends Schema {
    constructor() {
        super(...arguments);
        this.revision = 0;
        this.history = new ArraySchema();
        this.undoRequester = -1;
        this.canUndo = false;
        this.resultRequester = -1;
        this.proposedWinner = -1;
        this.revealedJson = "[]";
        this.turnPhase = Phase.Main;
        this.combatStage = ManualCombatStage.NONE.value;
        this.attackerSeat = -1;
        this.attackerPermanentId = "";
        this.attackTargetPermanentId = "";
        this.blockerPermanentId = "";
        this.signalSeat = -1;
        this.signalPermanentId = "";
        this.signalInstanceId = "";
        this.signalCardId = "";
        this.signalArtId = "";
        this.signalTargetPermanentId = "";
        this.signalTargetSeat = -1;
        this.signalRevision = 0;
        this.restartRequester = -1;
        this.restartFirstSeat = -1;
        this.restartCount = 0;
        this.canHatch = false;
        this.canMoveFromBreeding = false;
    }
}
__decorate([
    type("uint32")
], ManualTable.prototype, "revision", void 0);
__decorate([
    type(["string"])
], ManualTable.prototype, "history", void 0);
__decorate([
    type("int8")
], ManualTable.prototype, "undoRequester", void 0);
__decorate([
    type("boolean")
], ManualTable.prototype, "canUndo", void 0);
__decorate([
    type("int8")
], ManualTable.prototype, "resultRequester", void 0);
__decorate([
    type("int8")
], ManualTable.prototype, "proposedWinner", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "revealedJson", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "turnPhase", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "combatStage", void 0);
__decorate([
    type("int8")
], ManualTable.prototype, "attackerSeat", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "attackerPermanentId", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "attackTargetPermanentId", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "blockerPermanentId", void 0);
__decorate([
    type("int8")
], ManualTable.prototype, "signalSeat", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "signalPermanentId", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "signalInstanceId", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "signalCardId", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "signalArtId", void 0);
__decorate([
    type("string")
], ManualTable.prototype, "signalTargetPermanentId", void 0);
__decorate([
    type("int8")
], ManualTable.prototype, "signalTargetSeat", void 0);
__decorate([
    type("uint32")
], ManualTable.prototype, "signalRevision", void 0);
__decorate([
    type("int8")
], ManualTable.prototype, "restartRequester", void 0);
__decorate([
    type("int8")
], ManualTable.prototype, "restartFirstSeat", void 0);
__decorate([
    type("uint32")
], ManualTable.prototype, "restartCount", void 0);
__decorate([
    type("boolean")
], ManualTable.prototype, "canHatch", void 0);
__decorate([
    type("boolean")
], ManualTable.prototype, "canMoveFromBreeding", void 0);
export class GameState extends Schema {
    constructor() {
        super(...arguments);
        this.matchLogId = "";
        this.matchId = "";
        this.roomCode = ""; // set for private rooms, empty for public
        this.phase = Phase.None;
        this.turnCount = 0;
        this.turnSeat = 0; // active player
        this.isFirstPlayersFirstTurn = true; // first player skips first Draw (rulebook)
        // Single shared memory gauge. Convention: positive favors turnSeat; crossing to
        // the opponent's side ends the turn (see TurnStateMachine). Clamped [-10, 10].
        this.memory = 0;
        this.players = new ArraySchema(); // index === seat
        /**
         * Revision of this state, incremented once per closed batch of events (see
         * SequencedServerEvent). It pairs a patch with the batch whose mutations it carries,
         * so the client can narrate a batch over the board that batch produced.
         */
        this.stateVersion = 0;
        /** Public, server-owned clock snapshots; -1 means both clocks are paused. */
        this.matchTimer = false;
        this.timerStartSeconds = MATCH_TIMER_START_SECONDS;
        this.timerRefillSeconds = 60;
        this.timerRemaining0 = MATCH_TIMER_START_SECONDS;
        this.timerRemaining1 = MATCH_TIMER_START_SECONDS;
        this.timerActiveSeat = -1;
        this.inactivitySeat = -1;
        this.inactivityRemainingSeconds = 0;
        /** Each seat's own mulligan window; it is separate from the match clock. */
        this.mulliganTimerRemaining0 = 30;
        this.mulliganTimerRemaining1 = 30;
        this.gameOver = false;
        this.winnerSeat = -1; // -1 until decided
        this.spectatorCode = ""; // code-only observer access for public and private matches
        this.series = new SeriesState();
        /** Authoritative banlist choice, including after reconnect. Append to preserve field indexes. */
        this.unlimited = false;
        this.format = "standard";
        this.allowRollback = false;
        this.rollbackRevision = 0;
        this.rollbackRequestId = "";
        this.rollbackRequesterSeat = -1;
        this.rollbackKind = "";
        this.rollbackBusy = false;
        this.canUndoAction = false;
        this.canRollbackTurn = false;
        this.undoActionSeat = -1;
        this.rollbackTurnSeat = -1;
        this.rankedDeadlineAt = 0;
        this.rankedRemainingSeconds = 0;
        this.rankedOvertimeTurn = -1;
        this.gameMode = GameMode.AUTOMATIC.value;
        this.manual = new ManualTable();
        this.guestApproval = GuestApproval.NOT_REQUIRED.value;
    }
}
__decorate([
    type("string")
], GameState.prototype, "matchLogId", void 0);
__decorate([
    type("string")
], GameState.prototype, "matchId", void 0);
__decorate([
    type("string")
], GameState.prototype, "roomCode", void 0);
__decorate([
    type("string")
], GameState.prototype, "phase", void 0);
__decorate([
    type("uint32")
], GameState.prototype, "turnCount", void 0);
__decorate([
    type("uint8")
], GameState.prototype, "turnSeat", void 0);
__decorate([
    type("boolean")
], GameState.prototype, "isFirstPlayersFirstTurn", void 0);
__decorate([
    type("int8")
], GameState.prototype, "memory", void 0);
__decorate([
    type([PlayerState])
], GameState.prototype, "players", void 0);
__decorate([
    type(PendingDecision)
], GameState.prototype, "pendingDecision", void 0);
__decorate([
    type(CombatWindow)
], GameState.prototype, "combatWindow", void 0);
__decorate([
    type("uint32")
], GameState.prototype, "stateVersion", void 0);
__decorate([
    type("boolean")
], GameState.prototype, "matchTimer", void 0);
__decorate([
    type("uint16")
], GameState.prototype, "timerStartSeconds", void 0);
__decorate([
    type("uint16")
], GameState.prototype, "timerRefillSeconds", void 0);
__decorate([
    type("uint16")
], GameState.prototype, "timerRemaining0", void 0);
__decorate([
    type("uint16")
], GameState.prototype, "timerRemaining1", void 0);
__decorate([
    type("int8")
], GameState.prototype, "timerActiveSeat", void 0);
__decorate([
    type("int8")
], GameState.prototype, "inactivitySeat", void 0);
__decorate([
    type("uint8")
], GameState.prototype, "inactivityRemainingSeconds", void 0);
__decorate([
    type("uint8")
], GameState.prototype, "mulliganTimerRemaining0", void 0);
__decorate([
    type("uint8")
], GameState.prototype, "mulliganTimerRemaining1", void 0);
__decorate([
    type("boolean")
], GameState.prototype, "gameOver", void 0);
__decorate([
    type("int8")
], GameState.prototype, "winnerSeat", void 0);
__decorate([
    type("string")
], GameState.prototype, "spectatorCode", void 0);
__decorate([
    type(SeriesState)
], GameState.prototype, "series", void 0);
__decorate([
    type("boolean")
], GameState.prototype, "unlimited", void 0);
__decorate([
    type("string")
], GameState.prototype, "format", void 0);
__decorate([
    type("boolean")
], GameState.prototype, "allowRollback", void 0);
__decorate([
    type("uint32")
], GameState.prototype, "rollbackRevision", void 0);
__decorate([
    type("string")
], GameState.prototype, "rollbackRequestId", void 0);
__decorate([
    type("int8")
], GameState.prototype, "rollbackRequesterSeat", void 0);
__decorate([
    type("string")
], GameState.prototype, "rollbackKind", void 0);
__decorate([
    type("boolean")
], GameState.prototype, "rollbackBusy", void 0);
__decorate([
    type("boolean")
], GameState.prototype, "canUndoAction", void 0);
__decorate([
    type("boolean")
], GameState.prototype, "canRollbackTurn", void 0);
__decorate([
    type("int8")
], GameState.prototype, "undoActionSeat", void 0);
__decorate([
    type("int8")
], GameState.prototype, "rollbackTurnSeat", void 0);
__decorate([
    type("float64")
], GameState.prototype, "rankedDeadlineAt", void 0);
__decorate([
    type("uint16")
], GameState.prototype, "rankedRemainingSeconds", void 0);
__decorate([
    type("int32")
], GameState.prototype, "rankedOvertimeTurn", void 0);
__decorate([
    type("string")
], GameState.prototype, "gameMode", void 0);
__decorate([
    type(ManualTable)
], GameState.prototype, "manual", void 0);
__decorate([
    type("string")
], GameState.prototype, "guestApproval", void 0);
//# sourceMappingURL=GameState.js.map
import type { ActiveMatch } from "@aegis/shared/protocol/ActiveMatch";
import type { ActiveMatchClaim } from "@aegis/shared/protocol/ActiveMatchClaim";
import type { ActiveMatchDirectory } from "#api/rooms/activeMatch/ActiveMatchDirectory";
import { BotDifficulty } from "@aegis/shared/bot/BotDifficulty";
import type { BotStyle } from "@aegis/shared/bot/BotStyle";
import { GameMode } from "@aegis/shared/manual/GameMode";
import { type LiveMatch } from "@aegis/shared/protocol/LiveMatch";
import { Room, Client } from "colyseus";
import type { ReplayLibrary } from "../replays/ReplayLibrary.js";
import type { ReplayAnnotationStore } from "#api/replays/annotations/ReplayAnnotationStore";
import { GameState, type MatchBestOf, type DeckFormat } from "@aegis/shared";
import { type SeatJoinOptions } from "../engine/GameEngine.js";
import { type BotOptions } from "../bot/BotPlayer.js";
import type { AccountStore } from "#api/accounts/AccountStore";
import type { SeriesStore } from "../tournaments/series/index.js";
import { type RoomCodeDirectory } from "../cluster/roomCodes.js";
import { type SeriesContinuationOptions } from "./series/CasualSeries.js";
import { PrivateTurnOrder } from "@aegis/shared/protocol/PrivateTurnOrder";
import type { ConnectionDropStore } from "#api/connections/ConnectionDropStore";
/**
 * A draining deployment keeps its processes, and their CPU and memory, until its last room closes,
 * and an abandoned tab used to hold a room open for days. A match therefore ends after this long
 * without a player action, and a match on a draining deployment ends this long after draining began.
 */
export declare const MATCH_INACTIVITY_LIMIT_MS: number;
export declare const DRAINING_MATCH_LIMIT_MS: number;
export declare const FINISHED_MATCH_LIMIT_MS: number;
interface RoomCreateOptions extends Partial<SeriesContinuationOptions> {
    rankedPairId?: string;
    allowRollback?: boolean;
    matchTimer?: boolean;
    bestOf?: unknown;
    timerStartSeconds?: number;
    timerRefillSeconds?: number;
    seed?: number;
    private?: boolean;
    requireApproval?: boolean;
    turnOrder?: unknown;
    /** Reopens a private room under the code of the one that just finished. */
    roomCode?: unknown;
    botRoom?: boolean;
    rankedRoom?: boolean;
    manualRoom?: boolean;
    betaBattleRoom?: boolean;
    unlimitedRoom?: boolean;
    /** Only the registered bot/private handlers grant this capability. */
    allowUnlimitedSelection?: boolean;
    unlimited?: boolean;
    format?: DeckFormat;
    allowFormatSelection?: boolean;
    tournamentRoom?: boolean;
    tournamentGameId?: string;
    devScenario?: unknown;
    storyBattleId?: unknown;
}
/**
 * Join payload a client supplies via client.joinOrCreate(ROOM_TYPE, options). Extends the
 * engine-owned {@link SeatJoinOptions} (displayName + deck) with the transport-only private
 * room code, which the engine's seatPlayer has no use for.
 *
 * A tournament room is entered by one of two flows, told apart by which options are present:
 *
 *  - PROGRAM flow — `tournamentGameId` + `tournamentGameToken`. The token is a Tournament Game
 *    authorization issued by the series module to one participant. It carries the identity, so
 *    this flow needs no `authTicket` and never touches `room_tickets` or the legacy bracket.
 *  - LEGACY flow — `authTicket` + `tournamentMatchId`, the pre-program single-elimination path
 *    where `POST /tournaments/:id/matches/:matchId/ticket` mints a room ticket that names a match.
 *
 * The program options win when both are supplied. The legacy flow is untouched so existing
 * brackets keep running until the manager takes them over.
 */
export interface AegisJoinOptions extends SeatJoinOptions {
    rankedPairId?: string;
    rankedToken?: string;
    gameMode?: GameMode;
    storyBattleId?: string;
    storyGuestToken?: string;
    allowRollback?: boolean;
    spectator?: boolean;
    botDeck?: SeatJoinOptions["deck"];
    matchTimer?: boolean;
    timerStartSeconds?: number;
    timerRefillSeconds?: number;
    bestOf?: MatchBestOf;
    /** A later game of a casual best-of-three: the seat token the series handed this seat. */
    seriesToken?: string;
    deckId?: string;
    deckName?: string;
    community?: import("@aegis/shared/decks/UsedDeck").UsedDeck["community"];
    roomCode?: string;
    ranked?: boolean;
    authTicket?: string;
    tournamentMatchId?: string;
    tournamentGameId?: string;
    tournamentGameToken?: string;
    /**
     * How the client paces a chain of triggered effects. `sequential` plays them one at a time
     * at the viewer's Effect speed, so a bot opponent need not space them out itself.
     */
    presentationPacing?: "current" | "sequential";
}
/**
 * Registry of all live AegisRoom instances, keyed by roomId. Used by the HTTP
 * bot endpoint to look up rooms without going through the Colyseus matchmaker.
 */
export declare const roomRegistry: Map<string, AegisRoom>;
/** Point every room at a shared code directory (called once, at boot). */
export declare function setRoomCodeDirectory(directory: RoomCodeDirectory): void;
/** The directory in force, for callers that resolve codes outside a room. */
export declare function roomCodeDirectory(): RoomCodeDirectory;
export declare class AegisRoom extends Room<{
    state: GameState;
    metadata: {
        unlimited: boolean;
        format: DeckFormat;
        gameMode?: GameMode;
        live?: LiveMatch;
    };
}> {
    maxClients: number;
    private engine;
    private spectatorClients;
    private spectatorIdentities;
    private spectatorPrivacyReady;
    private seatByClient;
    /** Each seat's Effect speed, which sets how long the seat's clock waits for a batch to play. */
    private animationSpeed;
    private presentationLogWindows;
    /** Keyed by `seat:<n>` for players and by session id for spectators. */
    private lastChatAtBySender;
    private chatReports;
    private spokenBotLines;
    /** The number in each spectator's chat name, given the first time that spectator writes. */
    private spectatorNumbers;
    private spectatorsNumbered;
    /** The raw name each spectator joined with; `spectatorChatName` decides whether to show it. */
    private spectatorJoinNames;
    private accountByClient;
    private equippedRankedTierByClient;
    private rollbackHistory?;
    private engineHooks;
    private engineGeneration;
    private rollbackSequence;
    private rollbackPending?;
    private replayRecording?;
    private readonly liveReplayAnnotator;
    private readonly spectatorReplayDownloads;
    private replayDownloads;
    private replayFinished;
    private replayRequestTimes;
    private reportableDropBySeat;
    private readonly allowClientMessage;
    private readonly allowDroppedClientMessage;
    /** Index entries per `seat:account`, so repeated replay requests write the row once. */
    private replayIndexes;
    private rankedByClient;
    /** Clients that pace chains of triggered effects themselves (`presentationPacing: "sequential"`). */
    private chainPacingClients;
    private deckStartedAtBySeat;
    private livePreferredCardBySeat;
    private liveAvatarUrlByClient;
    private initialDeckBySeat;
    private readonly spectatorPrivacySubscriptions;
    private deckOwnerBySeat;
    private opponentDeckRequestTimes;
    private deckByClient;
    /**
     * Every StateView this room handed out, disposed with the room. @colyseus/schema's GC
     * backstop for undisposed views holds the state Root strongly, and the Root reaches this
     * room through the visibility port, so an undisposed view keeps the whole match alive.
     */
    private issuedViews;
    private previousPatchCarriedChanges;
    /**
     * Bot drivers by seat. An array rather than one field because a tournament confrontation between
     * two bots has to run with nobody connected at all, so both seats can be driven at once.
     */
    private bots;
    private botLevelSettings;
    private botExperimentRecord;
    /**
     * Which participant each tournament seat belongs to, recorded when the seat's authorization is
     * redeemed. A bot seat has no client and therefore no `accountByClient` entry, so this is the
     * only way the room can say who won.
     */
    private tournamentSeatHolders;
    private isBotRoom;
    private devScenario;
    private scenarioFixture;
    private storyBattleId;
    private soloBattle;
    private storyAccountId;
    private storyGuestHash;
    private readonly BOT_SEAT;
    private isPrivate;
    private guestApproval;
    private turnOrder;
    private isRankedRoom;
    private isBetaBattleRoom;
    private isUnlimitedRoom;
    private customBotDeck?;
    private isTournamentRoom;
    private tournamentMatchId;
    private tournamentGameId;
    private tournamentId;
    private tournamentRules;
    private readyTimeout;
    private waitingRoomTimeout;
    private tournamentBotRoomIdleTimeout;
    private matchStartRequested;
    private rankedPairId;
    private rankedRules;
    private rankedRoundClock;
    private rankedHeartbeatAt;
    private rankedStartPending;
    private liveListingStartedAt;
    private matchClock;
    private matchClockInterval;
    private matchLimitInterval;
    private gameOverAt;
    private lastPlayerActionAt;
    private readonly seatsThatActed;
    private rankedResultVoided;
    /** How many games this room's match runs to; only casual and private rooms play more than one. */
    private bestOf;
    private casualSeries;
    private rematchOffer;
    /** Seats claimed by series token in onAuth, for onJoin to honour. */
    private seriesSeatByClient;
    /** Series seats that arrived before their opponent, waiting to be seated together. */
    private seriesArrivals;
    /** Waiting series clients that already sent `ready`, which is sent only once per join. */
    private seriesEarlyReady;
    /** Set while a departure is being turned into a concession, so the series can tell it from a surrender. */
    private departingSeat;
    private closedByServer;
    /** Position of the last event put on the wire; the first event of a room is `seq` 1. */
    private eventSeq;
    /** Serial the batch ids are minted from. */
    private batchSeq;
    /** The batch events are currently being stamped into, if any. */
    private currentBatch;
    /** How many nested engine entries are inside the open batch; only the outermost closes it. */
    private batchDepth;
    /** Full channel request retained while its mirrored decision can be resumed. */
    private pendingDecisionRequest;
    /**
     * The `securityRevealed` of a check that has not closed yet, kept so a client that reconnects
     * mid-check is handed the reveal it missed. Unlike the pending decision and the combat window,
     * an open check has no mirror in synchronized state, so there is nothing a resumed client could
     * read it back from: it would resync to the current board and play the clash it never saw
     * opened, on a board that stood still for the seconds the check was asking its questions.
     */
    private openSecurityReveal;
    /** Ordinal of the last replay-relevant log line (see `replays/inputs/types.ts`). */
    private replaySeq;
    /** How many events the engine has emitted; places each replay input in the match. */
    private engineEvents;
    /** Set while the room runs code that can issue an engine input synchronously (see `ReplaySite`). */
    private replaySite;
    /** Seam: the tournament series module this room reports to. Tests substitute their own. */
    protected series(): SeriesStore;
    /** Seam: the account store this room reads identity and legacy bracket state from. */
    protected accounts(): AccountStore;
    protected connectionDrops(): Pick<ConnectionDropStore, "recordDrop" | "resolveDrop" | "recordClientReport"> | undefined;
    protected activeMatches(): ActiveMatchDirectory;
    private readonly RECONNECT_GRACE_SECONDS;
    private readonly RECONNECT_CLAIM_SECONDS;
    private readonly reconnectDeadlines;
    private readonly tokenBeforeLastReconnect;
    private readonly heldReconnections;
    private readonly pendingSeatTransfers;
    private readonly publishedActiveMatchAccounts;
    private readonly READY_TIMEOUT_SECONDS;
    private readonly COMBAT_WINDOW_TIMEOUT_SECONDS;
    private combatWindowTimeout;
    private combatWindowTimeoutKey;
    onAuth(client: Client, options: AegisJoinOptions): Promise<boolean>;
    /**
     * A later game of a casual series admits only the two seats of its series, by the token each was
     * handed, and seats them with exactly what they played game 1 with: the name and the deck are
     * locked for the series, so nothing in the join payload is trusted.
     */
    private authorizeSeriesSeat;
    private loadEquippedRankedTier;
    private refuseTournamentJoin;
    /**
     * Establishes who is joining, by whichever of the two tournament flows the options describe (see
     * {@link AegisJoinOptions}), or by the plain room ticket for casual and ranked play.
     *
     * The two flows are mutually exclusive in BOTH directions — by the options presented and by what
     * this room is already bound to. Colyseus builds its room-discovery query only from the filter
     * keys a client actually sends, so a legacy join carrying a spurious `tournamentGameId` would
     * otherwise create a room that a later program join for that game discovers and enters, seating a
     * non-participant in a real tournament game.
     *
     * `undefined` means the join is refused. The returned `commit` takes the exclusive claim and
     * records what the room must remember; it runs only once every other check has passed, and its
     * `false` is itself a rejection.
     */
    private resolveIdentity;
    onCreate(options: RoomCreateOptions): void | Promise<void>;
    private openTournamentGame;
    private reopenUnderCode;
    /**
     * The next game of a casual series, requested by the previous game's room. Every setting comes
     * from the series record, never from the request, which carries only the record's id and nonce.
     */
    private continueSeries;
    private initialize;
    /** Bot, ranked, tournament and hand-laid rooms always play a single game. */
    private offersSeries;
    private startRematchSeries;
    private seriesPort;
    private getBotResult;
    private recordRecentResults;
    /**
     * Publishes what this room is authoritative about: the outcome of the ONE game it ran.
     *
     * For a Tournament Game that is the whole story — the series module decides whether another game
     * opens, whether the confrontation is over and what a timeout means. The room does not know
     * whether this was game 2 of a best-of-three, and must not learn.
     */
    private recordAuthoritativeResult;
    /**
     * Names the winning seat the way the series module can accept it: by Account when a person won,
     * by participant when a bot did.
     *
     * A seated client is preferred over the recorded holder, so the ordinary human path is unchanged.
     * `undefined` means the seat belongs to nobody the room knows about, which is never expected and
     * must not be reported as somebody else's win.
     */
    private winnerOutcome;
    /**
     * Seats a tournament bot on its own Tournament Game authorization.
     *
     * This is the ONLY way a bot enters a tournament room, and deliberately not the path
     * {@link addBot} takes: `addBot` still refuses every tournament room, so `POST /bot/join` — the
     * one route that reaches it — cannot put a bot into a competitive event. What replaces that
     * blanket guard here is the authorization itself: the token is minted by the series module for a
     * participant of `kind: "bot"` seated in THIS game, it is single-use, and no HTTP surface can
     * obtain one. A caller without a valid token seats nothing.
     *
     * Returns false rather than throwing on every refusal, so a driver retrying a room it lost a race
     * for reads one uniform answer.
     */
    seatTournamentBot(input: {
        gameId: string;
        authorizationToken: string;
        botOptions?: BotOptions;
    }): Promise<boolean>;
    private holdTournamentBotRoom;
    private releaseTournamentBotRoom;
    private occupiedBotSeats;
    hasBotSeat(): boolean;
    /**
     * Arms the never-readying fallback once every seat is taken.
     *
     * Counted in SEATS rather than clients: a room with one person and one bot is full, and waiting
     * for a second client that is never going to connect would hang it for the whole timeout and then
     * start anyway.
     */
    private armReadyTimeoutIfSeated;
    private createGuestApprovalGate;
    private settleGuestApprovalDeparture;
    disconnect(closeCode?: number): ReturnType<Room["disconnect"]>;
    onDispose(): void;
    private assignView;
    private publishRoomRules;
    private liveMatch;
    private listLiveMatchWhenBothPlayersConsent;
    private syncSpectatorRoster;
    private refreshLiveListing;
    private publishSocialPresence;
    private refreshSpectatorPrivacy;
    canSpectateAccount(viewerId: string, code: string): Promise<boolean>;
    getOpponentAccountId(accountId: string): string | undefined;
    privateRoomInfo(): {
        unlimited: boolean;
        format: DeckFormat;
        gameMode?: GameMode;
        turnOrder: PrivateTurnOrder;
        hostAccountId?: string;
        waiting: boolean;
    };
    private canAdmitSpectator;
    private canAdmitTournamentSpectator;
    private authorizeTournamentSpectator;
    /** Public information only; the HTTP gateway calls this through cluster RPC. */
    spectatorInfo(roomCode?: string): {
        roomId: string;
        players: string[];
        spectators: number;
    } | null;
    onJoin(client: Client, options: AegisJoinOptions): void;
    private seatClient;
    private startScenarioNow;
    getQuickMatchAccountId(): string | undefined;
    /** Idempotent: only the first caller (ready-gate or timeout) actually starts the match. */
    private startMatchNow;
    private closeReservedRoom;
    private startAuthorizedMatch;
    onLeave(client: Client, code?: number): Promise<void>;
    private releaseSeatWithoutResult;
    private holdSeatForReconnect;
    private getPendingReconnections;
    private rotateHeldReconnection;
    findAccountSeat(accountId: string): ActiveMatch | null;
    transferAccountSeat(accountId: string): Promise<ActiveMatchClaim | null>;
    private findTransferableSession;
    private prepareSeatTransfer;
    private disconnectForSeatTransfer;
    private publishActiveMatches;
    private releaseAccountRoom;
    private releaseActiveMatch;
    private releaseActiveMatches;
    checkReconnectionToken(reconnectionToken: string): string;
    /**
     * A seat is gone for good. In a match that is a concession; in a series it can also forfeit the
     * rest of the series, which is why the departure is marked while the concession runs.
     */
    private concede;
    /**
     * Seat a bot as seat 1 and start the match. The room must have exactly one
     * human player already seated. Idempotent: a second call is a no-op.
     */
    private resolveSeriesDeckChoice;
    private isLegalRoomDeck;
    requestBot({ reconnectionToken, botDeckId, botDifficulty, botStyle, }: {
        reconnectionToken: string;
        botDeckId?: string;
        botDifficulty?: BotDifficulty;
        botStyle?: BotStyle;
    }): number;
    private assignBotExperimentArm;
    private createPracticeBotOptions;
    addBot(input?: {
        botDeckId?: string;
        botDifficulty?: BotDifficulty;
        botStyle?: BotStyle;
    } | string): boolean;
    /**
     * Bring every connected client's StateView up to date with the current state.
     *
     * Refreshes each client's EXISTING view in place (`GameEngine.refreshStateView`)
     * rather than replacing it with a fresh one. Replacing it wholesale — the prior
     * behavior — loses the view's memory of which cards it had already made visible,
     * so a card that just left a `@view`-tagged zone (e.g. played from hand) is no
     * longer visible to the freshly-built view at the exact moment its removal needs
     * encoding, and the encoder silently drops the delete: the client's copy of the
     * hand keeps the card forever, permanently out of sync with the (correct)
     * server state. `onJoin`/reconnect still build a fresh view because those send a
     * full snapshot rather than a delta, so there is nothing to lose there.
     */
    private rebuildClientViews;
    /**
     * The mutation seam's VisibilityPort: fan one card arrival out to every connected client's
     * view. Installed on the engine in `onCreate`.
     *
     * This is what replaced walking every private zone before every patch. `StateView.add`
     * force-queues an ADD for every field of the object it is given, so the old per-patch walk
     * made each patch re-encode the entire state for both seats — the client then spent all of
     * its main thread in the schema decoder. Exposing a card once, when it actually arrives,
     * carries the same information at a fraction of the bytes.
     */
    private readonly exposeCardToClients;
    private stateChangedSinceLastPatch;
    private patchIsIdle;
    /**
     * Refresh the public per-zone count mirrors before every state broadcast. The
     * hidden zones (deck/hand/security) are redacted per seat, so only these counts
     * convey their sizes to the opponent; recomputing here keeps them in lockstep with
     * the arrays after any mutation an intent caused (API-CONTRACT "Visibility";
     * ARCHITECTURE.md section 6). Colyseus calls this once per patch.
     */
    onBeforePatch(): void;
    /**
     * After each patch, each view forgets the cards whose move out of its sight that patch
     * carried (into a deck, or into the opponent's hand or face-down security). Otherwise a
     * later change to such a card, such as a deck reveal, is encoded for a refId the client
     * already dropped. Colyseus has no after-patch hook, and its patch timer calls this method.
     */
    broadcastPatch(): boolean;
    /**
     * Run one entry into the engine as a single batch of events.
     *
     * Every path from this room into `GameEngine` that can emit goes through here, so the
     * batch boundary is the rules boundary rather than the patch tick. A nested entry — a bot
     * acting from a settled action while the batch that settled it is still open — reuses the
     * open batch, because it is part of the same moment for the player watching.
     */
    private withBatch;
    private openBatch;
    /**
     * Put the envelope on an event and count it into the open batch.
     *
     * An event emitted with no batch open — the tail of an asynchronous resolution, which
     * continues after the intent that started it has returned — gets a batch of its own,
     * closed once the synchronous burst it belongs to has finished emitting.
     */
    private stamp;
    private openImplicitBatch;
    /**
     * End the open batch. A batch that emitted nothing (a rejected intent, a join) is closed
     * silently: there is nothing for a client to group.
     *
     * The close is broadcast with `afterNextPatch`, so it reaches clients only after the state
     * patch carrying the batch's mutations — the client narrating the batch then knows which
     * board it is narrating over. That patch is sent right here rather than on the next tick:
     * batches resolved within one tick (a whole turn start, an effect's chain) would otherwise
     * share one patch, the client would never see their revisions, and the board could only
     * jump to the last one while the narration was still reading out the first. A batch
     * belonging to one client is sent directly: it changed no shared state, so there is no
     * patch to wait for.
     */
    private closeBatch;
    private sendOpponentDeck;
    private replayMode;
    private sendReplayDownload;
    private buildParticipantReplayDownload;
    private sendSpectatorReplay;
    protected replays(): Pick<ReplayLibrary, "record">;
    protected replayAnnotations(): Pick<ReplayAnnotationStore, "addMarker" | "addNote">;
    /** A failed index write still delivers the file; the player can download it or save it to Drive as a guest would. */
    private replayIndex;
    /** The close is part of the batch it ends, so it takes the next `seq` and that batch's id. */
    private stampClose;
    /**
     * Hand a resumed client everything still open on it: the pending decision, the open combat
     * prompt, and the security check it may have reconnected into. Their richer channel messages
     * were sent while this socket was down and are never redelivered.
     */
    private resendOpenPrompts;
    /**
     * Keep the answer-timeout armed for exactly the combat window that is open. Driven off the
     * mirrored state rather than off individual event kinds, so every way a window closes — an
     * answer, an attack that ended early, the match ending — disarms it.
     */
    private syncCombatWindowTimeout;
    /**
     * Keep a full-state encode failure inside this room. Colyseus sends a joining or
     * reconnecting client its full state from the raw socket message handler, so a throw there
     * is an uncaughtException, and the process handler exits — dropping every room on it.
     *
     * `sendFullState` is private in the Colyseus typings, hence the instance-level wrap. The
     * retry rebuilds the seat's view, which re-runs the detached-card repair; a state that still
     * cannot be encoded closes this room only.
     */
    private guardFullStateSync;
    private nextReplaySeq;
    /**
     * Log an engine input the room issues itself, before it is applied, so `extractReplay` can feed
     * it back in order. Intents are recorded by `applyLoggedIntent` instead.
     */
    private recordReplayInput;
    /**
     * Run room code that can reach the engine synchronously from inside the engine's own flow. A
     * `broadcastPatch` ticks the room clock, so any due room timer fires inside it.
     */
    private atReplaySite;
    /** Log the deck a seat was just given; `player.join` names the session but not the seat. */
    private recordReplaySeat;
    private debug;
    /** Spectators and unseated clients have no clock; an unknown speed is ignored. */
    private handleAnimationSpeed;
    private handlePresentationReport;
    /**
     * Players and spectators may chat; anyone else is ignored. Messages inside the sender's
     * cooldown are dropped without a reply, and blocked words are masked before anyone, the
     * match log included, sees the text.
     */
    /**
     * Inactivity costs the match to the player the game is waiting on, as leaving would. With no
     * player connected, or when the deployment's drain deadline passes, the room closes without a
     * result: nothing is recorded, and the tournament scheduler voids an unfinished Tournament Game.
     */
    private enforceMatchLimits;
    private expireMatch;
    closeForCancelledTournament(): boolean;
    private admitClientMessage;
    private handleLiveReplayAnnotation;
    private handleChat;
    private offerChatReport;
    private handleChatReport;
    private speakBotLines;
    private chatSender;
    /** The spectator's join name, cleaned, or nothing when it is empty, offensive or a player's. */
    private spectatorChatName;
    private recordConnectionDrop;
    private resolveConnectionDrop;
    private handleConnectionReport;
    private debugError;
    private getInactivityInputKey;
    private syncMatchClock;
    /**
     * A seat never loses time waiting on an opponent who dropped. The dropped seat's own
     * clock keeps running, so leaving costs the leaver, not the player left behind.
     */
    private clockMode;
    private applyLoggedIntent;
    private guardedEngineHooks;
    private guardedVisibilityPort;
    private rollbackPlacement;
    private invalidateRollbackRequest;
    private refreshRollbackAvailability;
    private handleRollback;
    private performRollback;
    private handleIntent;
    /**
     * The revision the board will be at when the decision is asked. A decision is raised
     * inside the batch that produced it and `stateVersion` is bumped when that batch closes,
     * so an open broadcast batch means the answer belongs to the next revision.
     */
    private decisionStateVersion;
    private requestDecision;
}
export {};
//# sourceMappingURL=AegisRoom.d.ts.map
import type { ContinuousIdentitySpan } from "#api/engine/gameEngine/continuousIdentities/ContinuousIdentitySpan";
import { SnapshotContinuationRecorder } from "#api/engine/snapshot/SnapshotContinuationRecorder";
import type { SeededRandom } from "#api/engine/random/SeededRandom";
import { ManualController } from "#api/manual/ManualController";
import { ContinuousEffectScope } from "./effects/ContinuousEffectScope.js";
import { EffectTiming, GameState, type CardInstance, type Seat } from "@aegis/shared";
import type { CardColor, Permanent, ZoneRef } from "@aegis/shared";
import type { Client } from "colyseus";
import type { ScenarioFixture } from "./scenario/types.js";
import type { VisibilityZone } from "./state/access.js";
import type { RemovalCause } from "./effects/EffectContext.js";
import type { Intent, IntentResult } from "@aegis/shared";
import { MemoryGauge } from "./MemoryGauge.js";
import type { VisibilityPort } from "./state/access.js";
import { GameStateAccess } from "./state/access.js";
import { CombatController } from "./combat/controller.js";
import { WinCheck } from "./security/index.js";
import { SecurityDpLedger } from "./security/securityDp.js";
import { DeletionMaxDpLedger } from "./deletionMaxDp.js";
import { DpDeleteBudgetLedger } from "./dpDeleteBudget.js";
import { DecisionManager } from "./decisions/index.js";
import { type ResolverDecisions } from "./decisions/resolverDecisions.js";
import { MainPhaseController } from "./MainPhaseController.js";
import { BreedingPhaseController } from "./BreedingPhaseController.js";
import { ModifierLedger } from "./effects/primitives.js";
import { ContinuousEffectLedger } from "./effects/continuous.js";
import { SubTriggerRegistry, type SubTriggerSubscription } from "./effects/subtriggers.js";
import { type CardStateLookup } from "./cards/CardSource.js";
import { UseTracker } from "./effects/kernel.js";
import type { CardSource } from "./effects/CardSource.js";
import type { Effect } from "./effects/Effect.js";
import type { EffectModule } from "./effects/EffectModule.js";
import type { CollectedEffect } from "./effects/collect.js";
import type { EffectContext, GameAccess, Primitives, DecisionApi, TriggerInfo, SubTriggerEventName, SubTriggerSourceScope } from "./effects/EffectContext.js";
import { TurnStateMachine } from "./TurnStateMachine.js";
import { type Rng, type Decklist } from "./setup.js";
import { MulliganCoordinator } from "./mulligan.js";
import { mergeRuleDeletions, type PooledRuleDeletion } from "./gameEngine/ruleDeletions.js";
import { DigivolveSupport } from "./gameEngine/digivolveSupport.js";
import { BoardProjection } from "./gameEngine/projections.js";
import { RuleChecks } from "./gameEngine/ruleChecks.js";
import { securityStrikeCount } from "./gameEngine/securityStrike.js";
import { type ArmedSubTrigger } from "./gameEngine/subTriggerIdentity.js";
import type { GameEngineHooks, SeatJoinOptions } from "./gameEngine/types.js";
import type { PendingBlitzAttack } from "./gameEngine/blitz.js";
export { mergeRuleDeletions, securityStrikeCount };
export type { GameEngineHooks, SeatJoinOptions };
export declare class GameEngine {
    readonly state: GameState;
    readonly hooks: GameEngineHooks;
    readonly manual?: ManualController;
    readonly memory: MemoryGauge;
    readonly turnMachine: TurnStateMachine;
    readonly access: GameStateAccess;
    readonly win: WinCheck;
    readonly combat: CombatController;
    /** Decision request/response correlation (subsystem: intent-protocol-and-room). */
    readonly decisions: DecisionManager;
    /** The interactive Main-phase verb loop the turn machine awaits. */
    readonly mainPhase: MainPhaseController;
    /** The interactive Breeding-phase window the turn machine awaits. */
    readonly breeding: BreedingPhaseController;
    /** Per-turn use ledger for maxPerTurn accounting (shared with the effect stack). */
    readonly tracker: UseTracker;
    readonly runtimeCallbacks: import("./snapshot/RuntimeCallbackRegistry.js").RuntimeCallbackRegistry;
    readonly runtimeReferences: import("./snapshot/RuntimeReferenceRegistry.js").RuntimeReferenceRegistry;
    readonly runtimeObjects: import("./snapshot/RuntimeObjectRegistry.js").RuntimeObjectRegistry;
    readonly snapshotContinuation: SnapshotContinuationRecorder;
    /** Duration-scoped modifier store backing the effect primitives. */
    readonly modifiers: ModifierLedger;
    /**
     * Continuous-rule store (can't-X restrictions, name/trait aliases, keyword grants,
     * color waivers) the effect primitives write and combat/turn/cost reads. Shared
     * (not the per-primitives private fallback) so what a static effect records is what
     * the rest of the engine consults.
     */
    readonly continuous: ContinuousEffectLedger;
    /** Delayed / triggered sub-effect + replacement registry, shared with the primitives. */
    readonly subTriggers: SubTriggerRegistry;
    /**
     * Monotonic source for timing-window and individual effect-body identities
     * (KB Q2814 / BT2-053). A timing window can resolve several separate bodies.
     */
    windowTokenSeq: number;
    securityRemovalEventSeq: number;
    digivolutionTrashEventSeq: number;
    optionUseEventSeq: number;
    /** One identity per resolving body, preserving its parent's identity across nested effects. */
    readonly effectBodyTokens: number[];
    /**
     * The `windowToken` for the resolving-effect window currently in progress, or
     * `undefined` when no `fireTiming`/`fireTimingForInstance` call is on the stack.
     * `beginResolvingWindow` mints a fresh value only for the OUTERMOST call and leaves it
     * untouched for any NESTED call (e.g. a played token's own On Play firing while the
     * playing effect's resolve is still on the stack) — so every SubTrigger fire that
     * happens while resolving ONE top-level effect (however many nested timings it
     * triggers) shares the same token, while two genuinely separate top-level
     * resolutions get distinct tokens. Read by {@link fireSubTrigger}.
     */
    activeWindowToken: number | undefined;
    /** Async Main verbs accepted by the server but not yet fully resolved. */
    mainVerbContinuationsInFlight: number;
    counterResolutionInFlight: boolean;
    /** Nesting guard that defers state-based actions until a used Option finishes routing. */
    optionResolutionDepth: number;
    /** Used Options whose [Main] body is still running; its triggers wait for the post-use routing. */
    optionMainDepth: number;
    /** Nesting guard that keeps rule checks outside an effect body's atomic resolution. */
    effectResolutionDepth: number;
    /**
     * Main is open but its start-of-main timing has not finished yet. The input controller
     * deliberately opens before that asynchronous work completes, so this marks the interval
     * in which the phase LOOKS ready but the turn has not actually been handed to the player.
     */
    mainEntryPending: boolean;
    /** A valid pass held during Main entry or an accepted Main verb, replayed when that work settles. */
    deferredEndPhaseSeat: Seat | undefined;
    /**
     * Tail of the serialized Main-verb chain: each accepted verb starts only once the
     * previous one has fully settled, so two effect resolutions are never in flight at
     * once (see {@link continueMainVerb}).
     */
    mainVerbChain: Promise<void>;
    /**
     * Watchers already resolved by the timing window that shares their event (see
     * {@link withPendingSubTriggers}), keyed by {@link subTriggerIdentity} rather than by
     * subscription id: a continuous recompute tears down and RE-INSTALLS every continuous watcher
     * under a fresh id, so an id-keyed ledger would stop recognizing the watcher it just resolved
     * and the trailing bus fire would run it a second time. Populated only inside such a window and
     * cleared when the outermost one closes.
     */
    readonly consumedSubTriggerKeys: Set<string>;
    readonly announcedSubTriggerEffectKeys: Set<string>;
    /**
     * How many resolution loops that DRAIN the pending pool ({@link pendingWindowCollected}) are on
     * the stack. Parking a watcher only makes sense while one of them is running: with no draining
     * loop above it, a parked watcher would never be resolved at all.
     */
    pendingPoolDrainDepth: number;
    /**
     * How many attacks ordered by a still-resolving effect are running their steps
     * (`runAttackSteps`). The ordering effect's window stays open, so triggers derived inside
     * an attack step are parked for it unless that step drains them itself.
     */
    attackStepPauseDepth: number;
    /** Nesting depth of {@link withPendingSubTriggers} windows. */
    subTriggerWindowDepth: number;
    /** Watchers armed for the event of the enclosing window, offered to that window's resolver. */
    pendingWindowSubTriggers: ArmedSubTrigger[];
    /**
     * Third-party deletion watchers captured before the deleted permanent moves. They are
     * transferred to the deletion reaction window, which may itself be deferred until the
     * effect that caused the deletion finishes.
     */
    pendingDeletionSubTriggers: ArmedSubTrigger[];
    /** Battle-winner watchers explicitly grouped with a battle's resulting deletion window. */
    pendingBattleWonSubTriggers: ArmedSubTrigger[];
    /**
     * Watchers parked next to {@link pendingNestedTimingEffects} by
     * {@link parkArmedForEnclosingWindow}. Kept in a field of its own rather than in
     * {@link pendingWindowSubTriggers}: that list is SWAPPED per window, so a nested window would
     * drop entries pushed into the copy it discards on exit, while the parked half of an event
     * must survive exactly as long as the printed half it is simultaneous with.
     */
    parkedEntrySubTriggers: ArmedSubTrigger[];
    /** Printed timing effects triggered inside the currently resolving effect body. */
    pendingNestedTimingEffects: CollectedEffect[];
    /**
     * True while a play's pay-time window is running its reducers' costs. A Digimon deleted to
     * pay a "when this card would be played, by deleting 1 of your Digimon, reduce the cost"
     * clause is deleted as part of the play, so its [On Deletion] triggers SIMULTANEOUSLY with
     * the played card's [On Play] (KB Q5131) and the turn player orders the two. Without this
     * flag the deletion opens its own window during cost payment and resolves before the play
     * even happens, so no ordering choice is ever offered.
     */
    payingPlayCost: boolean;
    /**
     * Watchers triggered while a declared digivolution is still being paid for, or `undefined`
     * when no payment is running. They activate once the digivolution completes, in the same
     * batch as its [When Digivolving] effects (KB Q3999). Resolving them mid-declaration let
     * BT26-091 Yoshino Fujieda digivolve another Digimon with the very card being declared
     * (Discord 1555674174369042583).
     */
    digivolveCostSubTriggers: ArmedSubTrigger[] | undefined;
    /**
     * [On Deletion] effects collected from a play-cost deletion, waiting for that play's entry
     * window so the turn player orders them against the played card's [On Play] (Q5131). Kept
     * apart from {@link pendingNestedTimingEffects}, which any outermost window may drain.
     */
    pendingPlayCostDeletionEffects: CollectedEffect[];
    /**
     * Effects triggered while a would-leave "instead" replacement resolved (a Tamer's [On Play]),
     * waiting for the replaced leave's [On Deletion] window so the controller orders them together
     * (Q2934, Q2994, Q3021).
     */
    pendingLeaveReplacementEffects: CollectedEffect[];
    /** Security-removal reactions wait until the currently resolving effect finishes. */
    readonly deferredSecurityRemovalTriggers: Array<{
        payload: TriggerInfo;
        subscriptions: SubTriggerSubscription[];
        /**
         * Contexts bound when the removal HAPPENED, not when the reaction runs. The trigger has
         * already activated by then (KB Q2611/Q2629), so a watcher whose anchor dies in the battle
         * that follows the removal — an inherited ＜Draw 1＞ on the attacker's Digi-Egg, BT14-001 —
         * still resolves instead of being dropped for a missing anchor at flush time.
         */
        contexts: Map<number, EffectContext>;
    }>;
    flushingDeferredSecurityRemovalTriggers: boolean;
    readonly pendingEffectReaders: Set<() => readonly CollectedEffect[]>;
    /** Trigger windows created inside a resolving effect and activated only after that effect ends. */
    readonly deferredTimingWindows: Array<{
        readPendingEffects?: () => readonly CollectedEffect[];
        timing: EffectTiming;
        trigger: TriggerInfo;
        transientCandidates: readonly CardInstance[];
        ascensionCandidates?: readonly {
            instanceId: string;
            seat: Seat;
        }[];
        deletionSubTriggers?: readonly ArmedSubTrigger[];
    }>;
    flushingDeferredTimingWindows: boolean;
    /**
     * Cards a cross-permanent play-cost reducer committed at BeforePayCost (BT10-093: purple Digimon
     * pulled from under the player's Tamers), keyed by the played card's instanceId. Applied — placed
     * under the new permanent — by the play action once that permanent exists, before On Play fires.
     */
    readonly pendingPlayReducerPlacements: Map<string, string[]>;
    /**
     * Battle-area permanent ids a SELF `wouldBePlayed` reducer's cost body (BT12-112: "by placing 1 of
     * your [Shoutmon] as a digivolution card under this Digimon") selected at BeforePayCost, keyed by
     * the played card's instanceId — relocated UNDER the new permanent once it exists (same timing
     * constraint, and the same post-creation seam, as `pendingPlayReducerPlacements`; the two are
     * separate maps because this one relocates a whole PERMANENT via `relocatePermanent`, not loose
     * card instances via `placeUnder`).
     */
    /** Paid/declined material-zone clauses, scoped to one pending played instance. */
    readonly preparedDigiXrosCosts: Map<string, {
        handled: string[];
        delta: number;
        allowsTrash: boolean;
    }>;
    readonly pendingSelfReducerRelocations: Map<string, {
        permanentId: string;
        shedOwnCards?: boolean;
    }[]>;
    /** The effect verbs (effect-primitives) bound to this match. */
    readonly primitives: Primitives;
    /** The §17-1-3 state-based-action sweeps (the fixpoint that drives them stays here). */
    readonly ruleChecks: RuleChecks;
    /** The client-visible derivations of the board (keywords, affordances, targets). */
    readonly projection: BoardProjection;
    /** The digivolution paths that are not the digivolve verb itself. */
    readonly digivolveSupport: DigivolveSupport;
    /** The player-decision API (ctx.ask.*) backed by the DecisionManager. */
    readonly decisionApi: DecisionApi;
    /** The stack-resolver's controller prompts (chooseOrder / askOptional). */
    readonly resolverDecisions: ResolverDecisions;
    /** Lobby readiness per seat (analogue of RoomManager AllPlayerIsReady). */
    readonly readySeats: Set<Seat>;
    /** An activated ＜Blitz＞ whose resolving effect waits for the attack declaration. */
    pendingBlitzAttack: PendingBlitzAttack | undefined;
    /** Publicly played Rush attackers whose play crossed memory and still have their one action window. */
    readonly crossedMemoryRushAttackers: Set<string>;
    matchSetupStarted: boolean;
    /** Guards {@link GameEngineHooks.onBothReady} against firing more than once. */
    bothReadyFired: boolean;
    /** The opening-hand mulligan window (subsystem: deck-and-setup). */
    readonly mulligan: MulliganCoordinator;
    /** Decklists staged at seatPlayer, consumed by startMatch (index === seat). */
    readonly stagedDecks: (Decklist | undefined)[];
    /** Per-seat shuffle PRNG produced by setup (so a mulligan reshuffles deterministically). */
    rngForSeat: ((seat: Seat) => Rng) | undefined;
    randomStreams: readonly [SeededRandom, SeededRandom] | undefined;
    /** Monotonic source of permanentIds unique within the match. */
    permanentSeq: number;
    /** Shared completion barrier for the current continuous recompute batch. */
    recomputeInFlight: Promise<void> | undefined;
    /** Coalesces external recompute requests that arrive while a pass is rebuilding the ledgers. */
    recomputeQueued: boolean;
    searchRollout: boolean;
    reuseUnchangedContinuousRecomputes: boolean;
    continuousRecomputeKey: unknown[] | undefined;
    continuousRecomputePublished: boolean;
    continuousIdentitySpan: ContinuousIdentitySpan | undefined;
    /**
     * Cards linked since the last over-limit rule check (fed by the link verb through
     * `PrimitivesEngine.noteLinked`). Comprehensive Rules §4-9-5 trashes EXISTING link cards
     * "at the same time as the newly linked cards", so {@link chooseExcessLinkCards} keeps
     * these out of the candidate pool. Cleared after every completed rule-check fixpoint,
     * including quiet checks with no excess.
     */
    readonly justLinked: Set<string>;
    /** Last resolved continuous DP contribution, used only to preserve dependency inputs between passes. */
    private readonly continuousDpSeedState;
    /**
     * Which tier the code running RIGHT HERE belongs to, carried down the async call chain
     * rather than held in a field.
     *
     * A shared field alone cannot answer the question once two flows interleave: a
     * recompute is a long `await` chain, and a timing window resolving concurrently with it
     * (a play whose trailing recompute is still in flight while the next window opens) would
     * read the recompute's flag and tag its own one-shot modifiers `continuous` — the next
     * recompute clears that tier and the "for the turn" DP grant vanishes the instant it
     * lands. A flag flipped around the window instead has the mirror failure: the recompute's
     * own statics would stop being tagged and accumulate forever. Only per-flow state
     * separates them, which is what this store is.
     *
     * `undefined` (no enclosing scope) means the code is NOT on a continuous chain, and is
     * read as such — see {@link inContinuousPass}.
     */
    readonly continuousScope: ContinuousEffectScope;
    /** Trigger payload for the timing window currently resolving. */
    /** Transient security-DP modifiers during an active security check. */
    readonly securityDp: SecurityDpLedger;
    battleScopeSequence: number;
    /** Continuous DP-based-deletion maximum bonuses (rebuilt each continuous recompute). */
    readonly deletionMaxDp: DeletionMaxDpLedger;
    /** Continuous DP-based-deletion BUDGET bonuses (BT19-011's inherited modifier; rebuilt each continuous recompute). */
    readonly dpDeleteBudget: DpDeleteBudgetLedger;
    /** Monotonic source of instanceIds for token spawn. */
    instanceSeq: number;
    constructor(state: GameState, hooks: GameEngineHooks);
    /**
     * Build the runtime EffectContext for a card instance at a timing window
     * (subsystem boundary: this is the seam the activateEffect verb and, once wired,
     * fireTiming share). Binds the source's CardSource, the trigger payload, read-only
     * game access, the effect primitives (fx), and the decision API (ask).
     */
    /**
     * The board-query facade handed to every effect.
     *
     * Every closure it binds reads `this`, and `this.state` is readonly for the engine's life, so
     * one facade serves the whole match. It used to be rebuilt for each effect of each continuous
     * recompute — eight closures and an object per effect, several times per player action, all of
     * it immediately garbage.
     */
    gameAccess: GameAccess | undefined;
    /**
     * The primitive verbs handed to an effect, one cached object per owning seat.
     *
     * Only `gainMemory` varies with the source's owner, and a seat is 0 or 1, so the spread of the
     * whole primitives object — previously redone on every context build — collapses to two.
     */
    readonly primitivesBySeat: (Primitives | undefined)[];
    /**
     * The state lookup a CardSource delegates its placement/turn questions to.
     *
     * Built once per state rather than once per call: it closes over nothing but `this.state`,
     * and `cardSourceOf` runs for every candidate instance on every continuous recompute — several
     * times per player action — so rebuilding its closure set was pure allocation churn.
     */
    cardStateLookup: CardStateLookup | undefined;
    /**
     * CardSource is a value object over an instance's immutable identity (instanceId, cardId,
     * ownerSeat) whose placement queries are lazy closures, so one per instance stays correct for
     * the instance's whole life. Keyed weakly on the instance itself: an instance that leaves the
     * match takes its entry with it. `cardId`/`ownerSeat` are only ever assigned while building a
     * fresh instance (setup.ts, primitives' token creation), never re-assigned on a live one.
     */
    readonly cardSourceByInstance: WeakMap<CardInstance, CardSource>;
    readonly continuousEffectsBySource: WeakMap<CardSource, {
        module: EffectModule;
        effects: readonly Effect[];
    }>;
    /** Guards each immediate prevention from reactivating during its own resolution. */
    preventReentryGuard: {
        activeReplacementKeys: Set<string>;
    };
    readonly decoyCostPermanentIds: Set<string>;
    /** Stable effect key for a BT3-056-style ＜Digisorption＞ redirect's once-per-turn accounting. */
    /**
     * Fire the SubTrigger bus (System B) for `event`, running every armed watcher whose
     * captured `sourceFilter` matches the `payload` (delayed-and-rule-effects). Distinct
     * from `fireTiming` (System A, the EffectTiming collect-resolve framework): a watcher
     * here was installed by an already-resolved effect ("when you play a green Tamer,
     * draw 1") and reacts to a future event. Co-located with the matching `fireTiming`
     * order, but the bus carries the per-install payload predicate (System A does not).
     *
     * `makeContext` binds each watcher a fresh EffectContext anchored on its OWN source
     * permanent (so its body's "this Digimon" / controller scope resolve correctly) and
     * carries the event `payload` in `ctx.trigger` (so both the body and the `matches`
     * predicate can read what happened). A watcher whose source permanent has left the
     * field is skipped (its subscription was already dropped on leave).
     */
    /**
     * Guards `doRuleProcess` against re-entry while a state-based-action pass is mid-flight
     * (a deletion can fire an [On Deletion] effect that itself drives `resolveTiming`, which
     */
    ruleProcessing: boolean;
    /**
     * True while a player-declared digivolution draws its bonus card. That draw is still part
     * of the digivolution procedure ("after drawing 1 card from your deck, the digivolution
     * procedure has resolved"), and rule checks aren't performed during rule processing
     * (§17-1-2-1). A Digimon the new top card's aura drops to 0 DP is therefore deleted at the
     * [When Digivolving] checkpoint, and its reactions are ordered with those effects
     * (§15-4-3-3) instead of resolving inside the draw's own window.
     */
    drawingDigivolutionBonus: boolean;
    /** The seat whose end-of-turn window is resolving; undefined outside that window. */
    turnEndWindowSeat: Seat | undefined;
    /** Barrier costs trigger security-removal effects before the current security battle continues. */
    resolvingBarrierSecurityCost: boolean;
    /**
     * Triggered watcher events produced while a rule check is still reaching its fixpoint.
     * They become pending only after every immediately applicable rule process has finished.
     * This is observable for BT25-084/Q6399: paying its leave-prevention cost trashes the
     * controller's hand, but the resulting watcher cannot activate before the repeated
     * 0-DP rule check deletes Titamon.
     */
    readonly deferredRuleSubTriggers: {
        event: SubTriggerEventName;
        payload: TriggerInfo;
        armed: ArmedSubTrigger[];
    }[];
    /**
     * The deletions a rule-check fixpoint has performed but not yet reacted to, or `undefined`
     * outside a fixpoint. Set for the whole pass, so every sweep's `deletePermanent` collects
     * its [On Deletion] triggers here instead of resolving them (see
     * {@link resolveDeletionReactions}); {@link flushRuleTriggerPool} then opens ONE window
     * over the merged set. Rule checks are simultaneous (§17-1-3), and the effects they
     * trigger are simultaneous with each other too (§15-4-3-3), which is only observable if
     * they reach one prompt — hence one pool, whatever order the sweeps ran in.
     */
    ruleTriggerPool: PooledRuleDeletion[] | undefined;
    /**
     * Bind the security-and-win-check subsystem's `runSecurityCheck` to this match's
     * state and the engine's capabilities (subsystem boundary: combat opens the
     * door, security-and-win-check flips/resolves/declares). The CombatController
     * calls this for a successful, unblocked player-directed attack.
     *
     * The SecurityCheckDeps below are the seams that subsystem declared:
     *   - strikeFor: base 1 plus the attacker's ＜Security Attack +N＞ grants, summed from
     *     continuous.grantedKeywords (the securityAttack IR producer's consuming read).
     *   - fireTiming: the effect stack (OnSecurityCheck / OnLoseSecurity triggers).
     *   - resolveSecurityEffect: runs the flipped card's [Security] effect through the
     *     stack while the checked card has no area (CR 13-1-6), returning true when
     *     an effect activates.
     *   - dpOf / securityCardDp / isDigimon / deletePermanents: backed by the shared
     *     GameStateAccess + card data, identical to combat's own reads.
     */
    /**
     * Non-zero while `runSecurityCheck` is resolving. Effects triggered inside the check
     * announce themselves before the closing `securityChecked` event, so their
     * `effectTriggered` is stamped `duringSecurityCheck` for the client to hold.
     */
    securityCheckDepth: number;
    /**
     * CR §4-19 Arts Digivolve: after a DUAL card's Option side finishes resolving, one of
     * the controller's own permanents MAY digivolve into it for free instead of the
     * pending trash (§4-19-2: overwrite processing that replaces the trash step).
     * §4-19-1 says "one of your cards on the field may digivolve into that DUAL card
     * without paying the cost" — the COST is waived, not the digivolution REQUIREMENT
     * (mirrors the same "cost-free effect-digivolve" reading `digivolveFromInstance`
     * already applies elsewhere), so eligibility is exactly the normal EvoCost/alternate
     * digivolution-requirement match. When no permanent qualifies, no decision is even
     * raised (there's nothing to offer, so the pending trash proceeds untouched).
     */
    private readonly declinedAttackArts;
    /** Set once by the room; re-applied to each PlayerState as seats are filled. */
    visibilityNotify?: VisibilityPort;
    /**
     * Validate and apply one player intent. The engine's main entry point from the room;
     * {@link applyIntent} holds the router and the per-verb handlers.
     */
    getSnapshotCoreState(): {
        windowTokenSeq: number;
        permanentSeq: number;
        instanceSeq: number;
        battleScopeSequence: number;
        securityRemovalEventSeq: number;
        digivolutionTrashEventSeq: number;
        optionUseEventSeq: number;
        matchSetupStarted: boolean;
        bothReadyFired: boolean;
        readySeats: Seat[];
        stagedDecks: (Decklist | undefined)[];
        crossedMemoryRushAttackers: string[];
        justLinked: string[];
        continuousDpSeedState: [string, number][];
        declinedAttackArts: string[];
        announcedSubTriggerEffectKeys: string[];
    };
    restoreSnapshotCoreState(snapshot: ReturnType<GameEngine["getSnapshotCoreState"]>): void;
    /** The player the engine can accept input from, independent of presentation. */
    get inputSeat(): Seat | undefined;
    /** A room clock expires through the same terminal pipeline as other losses. */
    expireMatchTimer(seat: Seat): void;
    applyIntent(seat: Seat, intent: Intent): IntentResult;
    /**
     * The three fire seams tests reach through an `as unknown as` cast. Their bodies live in
     * {@link ./gameEngine/timing.ts}; these keep the shape those casts name so the harness has
     * one route to the production window instead of 86 hand-written ones.
     */
    /**
     * The two context seams ~90 card tests and the testkit reach by name. Their bodies live
     * in {@link ./gameEngine/effectContext.ts}; these keep the shape those call sites name.
     */
    cardSourceOf(instance: CardInstance): CardSource;
    buildEffectContext(source: CardSource, trigger: TriggerInfo, askOverride?: DecisionApi): EffectContext;
    /**
     * Leave prevention, consulted before any removal. Kept as a method because
     * ex7VolcanicdramonMechanism replaces it on the instance to force a prevented material;
     * a module-to-module call would walk past the replacement.
     */
    consultLeavePrevention(permanentIds: string[], cause?: RemovalCause, resolvingSeat?: Seat, opts?: {
        isBounce?: boolean;
        destination?: ZoneRef;
        insteadOnly?: boolean;
        playerAction?: boolean;
        isDigiXros?: boolean;
        keywordPreventions?: {
            interruptsEffect: boolean;
        };
        holdTriggered?: boolean;
    }): Promise<Set<string>>;
    /**
     * The two unsuspend sweeps opponentTurnFrequency and whenUnsuspended wrap on the instance
     * to record which seam each ＜Reboot＞ / Active-phase fire came from.
     */
    unsuspendForActivePhase(seat: Seat): Promise<string[]>;
    unsuspendAllForSeat(seat: Seat): Promise<string[]>;
    /**
     * Rebuild every continuous effect. Public: the room, the testkit and 500-odd tests await it
     * between steps, and st312SecurityRecompute drives it directly. {@link runContinuousPass}
     * keeps a method too -- tests replace it on the instance to count passes.
     */
    recomputeContinuousEffects(): Promise<void>;
    /** Rebuild passive ledgers inside an atomic stack change without publishing affordances. */
    recomputeContinuousDerivedEffects(): Promise<void>;
    runContinuousPass(noPromptAsk: DecisionApi, seed?: ReadonlyMap<string, number>, publishMemory?: boolean): Promise<void>;
    /**
     * The match-lifecycle and view surface the room drives. Bodies in
     * {@link ./gameEngine/matchLifecycle.ts}; these are the public API the room and the
     * tests call, so the class keeps their names and shapes.
     */
    seatPlayer(seat: Seat, sessionId: string, options: SeatJoinOptions): void;
    clearReady(seat: Seat): void;
    startMatch(): void;
    runMatch(): Promise<void>;
    startScenarioFixture(fixture: ScenarioFixture): void;
    collectStagedDecks(): [Decklist, Decklist] | undefined;
    chooseFirstPlayer(): Seat;
    runMulliganWindow(firstSeat: Seat): Promise<void>;
    startTurnLoop(): Promise<void>;
    runOneTurn(): Promise<void>;
    makeStateView(seat: Seat | undefined): Client["view"];
    refreshStateView(view: Client["view"], seat: Seat | undefined): void;
    forgetWithheldCards(view: Client["view"], seat: Seat | undefined): void;
    installVisibility(notify: VisibilityPort): void;
    exposeCardToView(view: Client["view"], viewerSeat: Seat | undefined, ownerSeat: Seat, zone: VisibilityZone, card: CardInstance): void;
    syncCounts(): void;
    flushHandAffordances(): void;
    refreshHandAffordances(): void;
    handleReconnect(seat: Seat): void;
    handleDisconnect(seat: Seat, consented: boolean): void;
    expireCombatWindow(): boolean;
    effectiveColorsOf(permanent: Permanent): CardColor[];
    linkMaxOf(permanent: Permanent): number;
    fireSubTrigger(event: SubTriggerEventName, payload?: TriggerInfo, sourceScope?: SubTriggerSourceScope): Promise<void>;
    fireTiming(timing: EffectTiming, trigger?: TriggerInfo, transientCandidates?: readonly CardInstance[]): Promise<void>;
    fireTimingForInstance(timing: EffectTiming, sourceInstanceId: string, trigger?: TriggerInfo, extraPending?: readonly CollectedEffect[]): Promise<void>;
    reactivateOnPlay(permanentId: string, opts?: {
        timings?: EffectTiming[];
        chooseOne?: boolean;
        outsideTriggerWindow?: boolean;
    }): Promise<boolean>;
    /** Whether an activated ＜Blitz＞ is waiting for `permanentId` to declare its attack. */
    hasAcceptedBlitzAttack(permanentId: string): boolean;
}
//# sourceMappingURL=GameEngine.d.ts.map
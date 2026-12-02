import { CardInstance, EffectTiming, type CardDefinition, type GameState, type Seat } from "@aegis/shared";
import type { DigivolveCostTriggers } from "./digivolve.js";
/** The narrowed intent this action handles (mirrors the @aegis/shared Intent variant). */
export interface PlayCardIntent {
    type: "playCard";
    instanceId: string;
    /** Optional target battle-area slot index (approximated; see hasEmptyBattleSlot). */
    targetSlot?: number;
    /**
     * Present when this play is a DigiXros declaration (place named materials under the card for a
     * per-material cost reduction). The GameEngine routes these to the DigiXros subsystem; the plain
     * play-card action ignores the field. See `actions/digiXros.ts` and the @aegis/shared DigiXrosPlan.
     */
    digiXros?: {
        materialInstanceIds: string[];
        expanderPermanentIds?: string[];
        underTamerHostPermanentId?: string;
    };
    /**
     * Present when this play is an Assembly declaration (place the exact named/traited TRASH-card
     * count under the card for a flat cost reduction, §7-3). The GameEngine routes these to the
     * Assembly subsystem; the plain play-card action ignores the field. See `actions/assembly.ts`
     * and the @aegis/shared AssemblyPlan.
     */
    assembly?: {
        materialInstanceIds: string[];
    };
    /**
     * Option-use declaration. DUAL cards default to Option use through this intent;
     * an explicit Digimon play is rejected because DUAL cards cannot be played (CR 7-1-1).
     * Their Digimon side is available through the separate digivolve intent.
     */
    useAs?: "digimon" | "option";
}
/** Stable rejection reasons (same vocabulary as the sibling `digivolve` action). */
export type PlayCardRejection = "not-your-turn" | "wrong-phase" | "decision-pending" | "game-over" | "no-such-player" | "card-not-in-zone" | "not-playable-kind" | "no-empty-slot" | "play-prohibited" | "color-requirement-unmet" | "insufficient-memory";
/** How the played card resolves once it leaves the hand. */
export type PlayMode = "permanent" | "option";
/** Result of validating a play-card intent without mutating anything. */
export type PlayCardCheck = {
    ok: false;
    reason: PlayCardRejection;
} | {
    ok: true;
    /** The hand instance being played, and its hand index. */
    instance: CardInstance;
    instanceIndex: number;
    /** Static definition of the played card. */
    definition: CardDefinition;
    /** Whether the card becomes a permanent or resolves as an option. */
    mode: PlayMode;
    /** Memory to pay (>= 0; -1 "no cost" already normalized to 0). */
    cost: number;
};
/** Events this action narrates (subset of @aegis/shared ServerEvent). */
export type PlayCardEvent = {
    kind: "cardPlayed";
    seat: Seat;
    cardId: string;
    instanceId?: string;
    fromZone?: string;
    artId?: string;
    permanentId?: string;
} | {
    kind: "memoryChanged";
    from: number;
    to: number;
    reason: string;
} | {
    kind: "cardsMoved";
    instanceIds: string[];
    from: string;
    to: string;
    optionUsed?: true;
};
/**
 * Injected side-effect dependencies. Each is owned by a sibling subsystem; the
 * defaults (`defaultPlayCardDeps`) keep play-card runnable and unit-testable in
 * isolation, and a real GameEngine passes its own (the canonical memory gauge, the
 * effect stack, the event emitter, the permanent-id allocator). This is the seam
 * that keeps package boundaries clean (ARCHITECTURE.md section 3).
 */
export interface PlayCardDeps {
    /**
     * Max memory the active seat may spend right now (source Player.MaxMemoryCost):
     * how far the gauge can still travel toward the opponent's side for this seat.
     */
    maxAffordable(state: GameState, seat: Seat): number;
    /** Spend `cost` memory for `seat` (source cost payment; moves the shared gauge). */
    payMemory(state: GameState, seat: Seat, cost: number): void;
    /**
     * Apply any active continuous play-cost modifiers (rule implementation play/use forms,
     * recorded by the static-continuous-effects layer) to the printed `base` cost for
     * `seat` playing `definition`, returning the cost actually paid. Optional: when
     * absent the printed cost is used unchanged. The engine binds this to the
     * ModifierLedger's `playCostFor`.
     */
    adjustedPlayCost?(state: GameState, seat: Seat, definition: CardDefinition, base: number): number;
    /**
     * Whether a seat-level play prohibition (RestrictPlay: "your opponent can't play <X>")
     * forbids `seat` from playing `definition` right now. Optional: when absent no play is
     * prohibited. The engine binds this to the continuous ledger's `isPlayBlocked` for the
     * playing seat (a manual play is the playing seat's own action — KB EX7-014 Q4673).
     */
    playProhibited?(state: GameState, seat: Seat, definition: CardDefinition): boolean;
    /**
     * Whether `seat` satisfies `definition`'s printed color requirement to play `instance`
     * right now, OR that requirement is currently waived (WaiveColorRequirement). Optional:
     * when absent the play is treated as color-legal (the default standalone behaviour).
     *
     * This is the MINIMAL color-legality gate (CONTEXT.md LOCKED Q3): it exists so the
     * WaiveColorRequirement effect has an observable consumer — the engine binds this to a
     * predicate that checks the printed color requirement and short-circuits to legal when
     * `continuous.hasColorWaiver(instance.instanceId)` is true. It is deliberately NOT the
     * full static/continuous color subsystem (Phase 4): no color is derived from effects.
     */
    colorRequirementMet?(state: GameState, seat: Seat, instance: CardInstance, definition: CardDefinition, mode: PlayMode): boolean;
    /** Allocate a permanentId unique within the match. */
    nextPermanentId(): string;
    /** Recompute derived DP after a new permanent enters, including player-wide modifiers. */
    recomputeDP?(permanentId: string): void;
    /**
     * Fire a timing window for one source instance through the effect stack
     * (registry -> collect -> ordered resolve). play-card fires On Play for a newly
     * placed permanent and the option activation for an Option card. Async because
     * resolution may await player decisions (ARCHITECTURE.md section 5). Supplied by
     * the engine so this module stays decoupled from effect-stack internals
     * (subsystems: effect-framework, effect-stack-resolution).
     */
    fireTiming(state: GameState, seat: Seat, timing: EffectTiming, sourceInstanceId: string): Promise<void>;
    /** Optional lightweight seam retained for standalone callers; production fireTiming owns the
     * complete manual-play entry window and publishes `whenPlayed` exactly once. */
    fireSubTrigger?(event: "whenPlayed", payload: {
        subjectPermanentId: string;
        playedPlayCost?: number;
    }): Promise<void>;
    /** Defer rule processing until an Option has completed its trash/Arts/Delay routing. */
    beginOptionResolution?(): void;
    /** Mark the Option's [Main] body finished, before its Arts Digivolve or trash routing. */
    finishOptionMain?(): void;
    /** Release the Option-resolution deferral and run the pending rule-process fixpoint. */
    finishOptionResolution?(): Promise<void>;
    /** Capture listeners at use; activate the captured group after Main and post-use routing. */
    prepareOptionUsed?(usedInstanceId: string, usedOptionCost?: number): () => Promise<void>;
    /** Legacy standalone seam for callers without trigger snapshots. */
    fireOptionUsed?(usedInstanceId: string, usedOptionCost?: number): Promise<void>;
    /**
     * Project the Option's rules-relevant use cost before payment and its [Main] effect resolve.
     * This is separate from the paid play cost: intrinsic card-level reductions affect this value,
     * while payment-only reductions do not. Optional and only consulted for Option plays.
     */
    optionUseCost?(state: GameState, seat: Seat, instance: CardInstance, passiveCost: number): number;
    /**
     * Pay-time interactive cost FINALIZATION (the BeforePayCost hook). After the synchronous
     * `validatePlayCard` produced the passive-modifier cost for the immediate IntentResult, the
     * async apply path calls this BEFORE spending memory: it fires the in-hand card's
     * `BeforePayCost` window (where a `ReducePlayCost` action may run an OPTIONAL server-side
     * payment — trash a card / sacrifice a Digimon — and earn a cost delta), then returns the
     * FINAL cost to pay, floored at 0 (EX9-043 / BT25-076). The reduction is computed
     * server-side; the client never supplies the delta (T-08-26 / T-08-27). Optional: when absent
     * the passive `baseCost` is paid unchanged (the standalone default, no interactive hook). The
     * engine binds this to a fire of `EffectTiming.BeforePayCost` for the played instance that reads
     * `ctx.playCostDelta`.
     */
    finalizePlayCost?(state: GameState, seat: Seat, instance: CardInstance, definition: CardDefinition, baseCost: number, mode: PlayMode): Promise<number>;
    /**
     * SYNCHRONOUS predicate: does `instance` have any `BeforePayCost` effect (i.e. is the pay-time
     * interactive cost-reduction hook relevant for this play)? The overwhelming majority of cards do
     * NOT, so this lets `applyPlayCard` skip the async `finalizePlayCost` await entirely for them —
     * preserving the established same-microtask placement that callers (and existing tests) rely on.
     * Only the rare BeforePayCost card (EX9-043 / BT25-076) takes the async finalization path.
     * Optional: when absent, `finalizePlayCost` is consulted for every play (the standalone default).
     */
    hasBeforePayCost?(instance: CardInstance): boolean;
    holdCostTriggers?(): DigivolveCostTriggers;
    /** Read-only lower bound after pay-time reducers; undefined means not projectable. */
    minimumDeferredPlayCost?(instance: CardInstance, baseCost: number): number | undefined;
    /**
     * After the played card becomes a permanent (mode "permanent"), place under it any cards a
     * cross-permanent play-cost reducer committed during BeforePayCost (BT10-093 places purple Digimon
     * pulled from under the player's Tamers as the played card's digivolution cards). Runs BEFORE On
     * Play so those cards are part of the stack the [On Play] effect sees. Optional / no-op by default.
     */
    placePendingDigivolution?(playedInstanceId: string, permanentId: string): Promise<void>;
    /**
     * CR §4-19 Arts Digivolve: a rule on DUAL cards, not a per-card effect. After a DUAL
     * card's Option side finishes resolving, instead of the pending trash, one of the
     * controller's permanents on the field MAY digivolve into it without paying the cost
     * (§4-19-2: overwrite processing that REPLACES the trash step). Consulted only for
     * `isDualCard` cards resolved via the Option branch, while the instance still sits in
     * the resolving-option slot. Returns true when a permanent accepted the digivolve (the
     * instance is consumed and must NOT also be trashed); false when declined, timed out,
     * or no eligible target exists — the caller falls through to the normal trash.
     * Optional: when absent, an Option-side DUAL card always trashes (the prior behavior).
     */
    artsDigivolve?(state: GameState, seat: Seat, instance: CardInstance, definition: CardDefinition): Promise<boolean>;
    /** Optional narration hook (server -> client event log). */
    emit?: (event: PlayCardEvent) => void;
}
/** What applyPlayCard produced (for the caller / tests / event log). */
export interface PlayCardOutcome {
    cardId: string;
    instanceId: string;
    mode: PlayMode;
    cost: number;
    /** Set when a permanent was created (mode === "permanent"). */
    permanentId?: string;
}
/** The enter-field timing fired for a newly played permanent. */
export declare const ON_PLAY_TIMING = EffectTiming.OnPlay;
/** The activation timing fired for a played Option card. */
export declare const ON_USE_OPTION_TIMING = EffectTiming.OnUseOption;
/**
 * Validate a play-card intent against current authoritative state. Pure: mutates
 * nothing. Checks run in the API-CONTRACT order (game/decision gates ->
 * seat/turn/phase -> legality), rejecting with a stable reason on the first failure.
 */
export declare function validatePlayCard(state: GameState, seat: Seat, intent: PlayCardIntent, deps: Pick<PlayCardDeps, "maxAffordable" | "adjustedPlayCost" | "playProhibited" | "colorRequirementMet" | "hasBeforePayCost" | "minimumDeferredPlayCost">): PlayCardCheck;
/**
 * Apply a play-card. Validates first (so it is safe to call directly), then mutates
 * authoritative state in the source order:
 *
 *   1. pay the memory cost (moves the shared gauge),
 *   2. remove the played card from hand,
 *   3a. (permanent) create a new battle-area Permanent (top card, DP from the
 *       definition, unsuspended, not in breeding), emit cardPlayed + cardsMoved,
 *       then fire On Play through the effect stack; or
 *   3b. (option) fire the option activation through the effect stack, then move the
 *       card to trash, emitting cardPlayed + cardsMoved.
 *
 * Steps that touch sibling subsystems (memory, effect stack) are delegated to
 * injected deps. Returns a structured outcome, or a rejection if validation fails.
 * Async because the effect-stack firing can await player decisions.
 */
export declare function applyPlayCard(state: GameState, seat: Seat, intent: PlayCardIntent, deps: PlayCardDeps): Promise<{
    ok: false;
    reason: PlayCardRejection;
} | {
    ok: true;
    outcome: PlayCardOutcome;
}>;
/**
 * Default, source-faithful memory implementation play-card can run against in
 * isolation (and a sensible fallback). The canonical owner of memory math is the
 * `memory-gauge` subsystem (MemoryGauge.ts); a real GameEngine passes that in. The
 * convention matches the Aegis schema: the shared gauge is positive-favors-turnSeat,
 * clamped [-10, 10], and the active seat spends by moving the gauge toward the
 * opponent's side. Identical math to the sibling digivolve action's defaults so the
 * two verbs cannot diverge on cost.
 *
 * A real GameEngine injects MemoryGauge.maxCostFor / .pay; this default is only
 * for standalone runs and tests.
 */
export declare const defaultPlayCardDeps: Pick<PlayCardDeps, "maxAffordable" | "payMemory">;
//# sourceMappingURL=playCard.d.ts.map
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
import type { RuntimeCallbackRegistry } from "#api/engine/snapshot/RuntimeCallbackRegistry";
import { EffectTiming, type CardDefinition, type CardInstance, type GameState, type Permanent, type Seat, type Keyword } from "@aegis/shared";
import { type CardStateLookup } from "../cards/CardSource.js";
import type { CardSource } from "./CardSource.js";
import { type CollectedEffect } from "./collect.js";
import { UseTracker } from "./kernel.js";
import { type ContinuousEffectLedger } from "./continuous.js";
import type { DecisionApi, EffectContext, GameAccess, Primitives, TriggerInfo } from "./EffectContext.js";
/**
 * The live-state lookup a CardSource needs (engine/cards/CardSource.ts), bound to
 * an authoritative GameState. Resolves where a card instance currently sits (its
 * permanent, whether that permanent is in a battle area) and whose turn it is.
 *
 * This is the seam the read-only card-data-model depends on instead of reaching
 * into GameState directly (card-module contract): the framework owns it.
 */
export declare function createCardStateLookup(state: GameState): CardStateLookup;
/**
 * Concrete plumbing that binds the effect-framework runtime context to the
 * authoritative GameState. The `EffectContext` interface (EffectContext.ts) is the
 * contract card modules are written against (card-module contract); this is
 * its implementation seam.
 *
 * What lives here (this subsystem, effect-framework):
 *   - `createGameAccess`: a complete, read-only GameAccess over GameState.
 *   - `createEffectContext`: assembles an EffectContext from its parts.
 *
 * What is supplied by OTHER subsystems and injected in:
 *   - `Primitives` (fx) -> effect-primitives subsystem.
 *   - `DecisionApi` (ask) -> effect-stack-resolution subsystem.
 * Until those land, `unimplementedPrimitives` / `unimplementedDecisions` give a
 * context whose verbs throw a clear error, so an un-implemented primitive fails loudly
 * inside a card's resolve() instead of silently doing nothing.
 */
/**
 * Read-only access to authoritative state for effect guards and bodies. Pure: it
 * only reads `state`; it never mutates. Mutation is the job of Primitives (fx).
 */
export declare function createGameAccess(state: GameState, linkMaxDelta?: (permanentId: string) => number, linkCostReduction?: (recipientId: string, cardTraits: readonly string[]) => number, hasKeyword?: (permanentId: string, keyword: string) => boolean, digivolvedThisTurn?: (seat: Seat) => boolean, isTimingEffectDisabled?: (permanentId: string, timing: "whenDigivolving" | "whenAttacking" | "onPlay") => boolean, effectiveColors?: (permanent: Permanent) => import("@aegis/shared").CardColor[], colorRequirementWaived?: (instanceId: string) => boolean, colorRequirementAlternatives?: (instanceId: string) => import("@aegis/shared").CardColor[], canDeclareAttack?: (permanent: Permanent) => boolean, effectiveTraitsResolver?: (permanentId: string, printedTraits: readonly string[]) => string[], effectiveKindsResolver?: (permanentId: string, printedKinds: readonly import("@aegis/shared").CardKind[]) => import("@aegis/shared").CardKind[], baseGrantedDigivolve?: (seat: Seat, base: Permanent, evolving: CardDefinition, sourceZone?: import("@aegis/shared").ZoneRef) => {
    cost: number;
} | undefined, effectiveDP?: (permanentId: string) => number, linkCostReductionGrant?: (recipientId: string, cardTraits: readonly string[]) => {
    amount: number;
    controllerSeat?: Seat;
    optional?: boolean;
    oncePerTurnKey?: string;
    sourceCardId?: string;
} | undefined, effectiveNamesResolver?: (permanent: Permanent, printedName: string) => string[], battleOpponentOf?: (permanentId: string) => Permanent | undefined): GameAccess;
/** Assemble the runtime EffectContext handed to canTrigger/canActivate/resolve. */
export declare function createEffectContext(parts: {
    source: CardSource;
    trigger: TriggerInfo;
    game: GameAccess;
    fx: Primitives;
    ask: DecisionApi;
    usage?: UseTracker;
    activeTiming?: string;
    activeEffectText?: string;
    activeEffectKey?: string;
    conferredToPermanentId?: string;
    conferralGranterInstanceId?: string;
    discardedStackSourceProof?: import("./EffectContext.js").DiscardedStackSourceProof;
}): EffectContext;
/**
 * A Primitives whose every verb throws. Used for guard evaluation and tests that
 * need a complete EffectContext without a live engine; a card that reaches an
 * un-implemented verb fails loudly. Production always injects the real
 * `createPrimitives(engine)` from `engine/effects/primitives.ts`.
 */
export declare function unimplementedPrimitives(): Primitives;
/**
 * A DecisionApi whose every call throws. Used for guard evaluation and tests that
 * need a complete EffectContext without a live decision manager. Production always
 * injects the real `createDecisionApi` from `engine/decisions/decisionApi.ts`.
 */
export declare function unimplementedDecisions(): DecisionApi;
/**
 * Everything the framework needs to evaluate effects against a live match: the
 * authoritative state plus the verbs/decision API the resolver will inject (from
 * the effect-primitives and effect-stack-resolution subsystems).
 */
export interface EffectEnvironment {
    runtimeObjects?: RuntimeObjectRegistry;
    runtimeCallbacks?: RuntimeCallbackRegistry;
    state: GameState;
    fx: Primitives;
    /** Resolve effect verbs from the collected source's controller/owner context. */
    fxForSource?: (source: CardSource) => Primitives;
    ask: DecisionApi;
    /** Per-turn use ledger for maxPerTurn accounting (engine-owned, reset each turn). */
    tracker: UseTracker;
    /** Continuous rules including stack-effect conferrals. */
    continuous: ContinuousEffectLedger;
    hasKeyword?: (permanentId: string, keyword: string) => boolean;
    battleOpponentOf?: (permanentId: string) => Permanent | undefined;
    baseGrantedDigivolve?: GameAccess["baseGrantedDigivolve"];
    digivolvedThisTurn?: (seat: Seat) => boolean;
    effectiveColors?: (permanent: Permanent) => import("@aegis/shared").CardColor[];
    colorRequirementWaived?: (instanceId: string) => boolean;
    colorRequirementAlternatives?: (instanceId: string) => import("@aegis/shared").CardColor[];
    /** Shared ordinary-attack legality used by attack costs before they are offered. */
    canDeclareAttack?: (permanent: Permanent) => boolean;
    /** Trigger payload for the active timing window. */
    triggerInfo?: TriggerInfo;
}
/**
 * The full instance -> CardSource -> EffectContext -> collection chain, ready for
 * the engine. Given the match environment, a firing `timing`, and the candidate
 * card instances that could contribute at that timing, return the effects that
 * actually TRIGGER (kernel canTrigger applied), each paired with its source.
 *
 * This is the single entry point the effect-stack-resolution subsystem builds its
 * ordered, interruptible resolution loop on top of (it then orders the result,
 * prompts for optionals, and awaits resolve). It mutates nothing itself.
 */
export declare function gatherTriggeredEffects(env: EffectEnvironment, timing: EffectTiming, candidateInstances: readonly CardInstance[], grantSnapshot?: {
    stackEffectConferrals: readonly {
        targetPermanentId: string;
        stackInstanceId: string;
        trigger?: string;
        excludeInherited?: boolean;
        excludeKeywords?: Keyword[];
        inheritedOnly?: boolean;
        granterInstanceId?: string;
    }[];
    customEffectGrants: readonly {
        grantId?: number;
        instanceId: string;
        token: string;
        isActive?: () => boolean;
    }[];
    recipientFollowingGrantIds?: readonly number[];
    onDeletionAtEndOfAttackProjections: readonly string[];
}): CollectedEffect[];
//# sourceMappingURL=context.d.ts.map
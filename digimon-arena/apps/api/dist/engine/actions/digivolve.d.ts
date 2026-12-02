import { CardKind, EffectTiming, type CardColor, type CardInstance, type CardDefinition, type DigivolutionRequirement, type DigivolveMechanic, type EvoCost, type GameState, type Permanent, type Seat, type ServerEvent, type ZoneRef } from "@aegis/shared";
/**
 * The `digivolve` verb (subsystem: digivolve).
 *
 * Stack a higher-level Digimon from hand onto an existing permanent that meets an
 * EvoCost (color + level), pay the digivolve cost, draw 1, carry the base
 * permanent's suspended state onto the new top, and fire the When Digivolving
 * timing through the effect stack. Manages the digivolution-card stack that grants
 * inherited (ESS) effects.
 *
 *  - EvoCost match + legality: documented behavior (`EvoCosts`, `CanEvolve`,
 *    `CanPlayCardTargetFrame`); the printed color+level test at documented behavior ~596-604.
 *  - Placement + draw + suspended carry: documented behavior (the play/evolve path:
 *    `AddCardSource`, `oldIsTapped_playCard`/`IsSuspended`, the post-evolve
 *    `DigivolveCount_ThisTurn++` then `new rule implementation(owner, 1).Draw()`).
 *  - Max payable memory: documented behavior `MaxMemoryCost`.
 *  - When Digivolving timing: documented behavior.
 *
 * Server-authoritative and platform-independent: no presentation and transport.
 * The functions below are pure with respect to their inputs — `validateDigivolve`
 * mutates nothing; `applyDigivolve` mutates only the passed schema instances and
 * delegates side effects (draw, effect-stack firing, event emission) to injected
 * dependencies so this module neither duplicates nor pre-empts the memory-gauge,
 * effect-primitives, or effect-stack-resolution subsystems.
 */
/** The narrowed intent this action handles (mirrors @aegis/shared Intent variant). */
export interface DigivolveIntent {
    type: "digivolve";
    permanentId: string;
    instanceId: string;
    /** When true AND both the printed EvoCost AND an alternate digivolution requirement
     * match, use the alternate requirement's cost instead of the printed one. When only
     * one path matches, that path is always used regardless of this flag. */
    useAlternateCost?: boolean;
    /** @deprecated Use `appFusionLinkInstanceId`. Retained for existing clients and recorded replays. */
    appFusionLinkedInstanceId?: string;
    /** Explicit server-validated alternate path. Indexes `digivolutionRequirementsFor(cardId)`. */
    alternateRequirementIndex?: number;
    /** Explicitly activate the card's ＜Blast Digivolve＞ cost waiver. Omitted for normal evolution. */
    useBlastDigivolve?: boolean;
    /** Explicit App Fusion material; must be linked to this battle-area Digimon. */
    appFusionLinkInstanceId?: string;
}
/** Stable rejection reasons (subset of the API-CONTRACT intent-validation vocabulary). */
export type DigivolveRejection = "not-your-turn" | "wrong-phase" | "decision-pending" | "game-over" | "no-such-player" | "card-not-in-zone" | "no-such-permanent" | "not-controller" | "not-a-digimon" | "invalid-evolution" | "insufficient-memory";
/**
 * Which digivolution mechanic the validated path represents, for the client's cut-in tier.
 * Read off the same booleans `applyDigivolve` pays the cost from, so the announcement and the
 * payment can never describe different mechanics.
 *
 * Exported so the ordering is a unit-testable contract rather than an unobservable
 * branch inside the apply path.
 *
 * Ordered most specific first. ＜Burst Digivolve＞ outranks a ＜Blast Digivolve＞ waiver because
 * a burst is the grander beat and the waiver may accompany it; `usedBaseGranted` outranks the
 * generic alternate because a base-granted path bypasses the alternate handling entirely.
 * Armor and X-Antibody are NOT distinguishable here: the card compiler collapses every
 * "digivolve from [ExactCard]" path into the same gateless alternate requirement, so they
 * report `alternate` rather than a guess.
 */
export declare function digivolveMechanicOf(check: Extract<DigivolveCheck, {
    ok: true;
}>): DigivolveMechanic;
/** Result of validating a digivolve intent without mutating anything. */
export type DigivolveCheck = {
    ok: false;
    reason: DigivolveRejection;
} | {
    ok: true;
    /** The permanent being digivolved. */
    permanent: Permanent;
    /** The hand instance becoming the new top, and its hand index. */
    evolving: CardInstance;
    evolvingIndex: number;
    /** The chosen linked material when declaring the App Fusion procedure. */
    appFusionLink?: CardInstance;
    /** Static definition of the evolving card. */
    definition: CardDefinition;
    /** The EvoCost entry satisfied by the base permanent's top card (printed color+level path). */
    evoCost?: EvoCost;
    /** The alternate digivolution requirement satisfied (trait/name/text-gated path).
     * Present even when evoCost also matched, so callers can detect the multi-path case. */
    altRequirement?: DigivolutionRequirement;
    /** True when the cost path actually used is the alternate requirement (not the printed
     * EvoCost) — drives the alternate placement-cost payment in applyDigivolve. */
    usedAlternate: boolean;
    /** True when the path used is a base-granted digivolve (ST7-03/BT6-060) — bypasses the
     * printed color+level requirement and the alternate placement/Digisorption handling. */
    usedBaseGranted: boolean;
    /** True when the evolving card's ＜Blast Digivolve＞/＜Blast DNA Digivolve＞ keyword waives
     * the memory cost (§16-26-1/§16-31-1) — skips every other cost modifier in applyDigivolve. */
    blastWaived: boolean;
    /** Memory to pay = the chosen path's cost. */
    cost: number;
    /** Printed/unmodified memory cost for the chosen path. */
    printedCost: number;
    /** The Digimon a Tamer base digivolves as, when it digivolves as if it is one (KB Q1157). */
    baseAsDigimon: CardDefinition | undefined;
};
/**
 * Injected side-effect dependencies. Each is owned by a sibling subsystem; the
 * defaults below keep digivolve runnable and unit-testable in isolation, and a
 * real GameEngine passes its own (the canonical memory gauge, the draw primitive,
 * the effect stack, the event emitter). This is the seam that keeps the package
 * boundaries clean (ARCHITECTURE.md section 3).
 */
export interface DigivolveDeps {
    grantedBaseExactNames?(state: GameState, permanent: Permanent): readonly string[];
    /**
     * Max memory the active seat may spend right now (source Player.MaxMemoryCost).
     * Returns how far the gauge can still travel toward the opponent's side.
     */
    maxAffordable(state: GameState, seat: Seat): number;
    /** Spend `cost` memory for `seat` (source cost payment; moves the shared gauge). */
    payMemory(state: GameState, seat: Seat, cost: number): void;
    adjustedDigivolveCost?(state: GameState, target: Permanent, base: number, into?: CardDefinition, opts?: {
        consumeOnce?: boolean;
        costDelta?: number;
    }): number;
    /** A matching would-digivolve interruption resolves before final affordability is checked. */
    deferAffordabilityForWouldDigivolve?(state: GameState, seat: Seat, target: Permanent, into: CardDefinition): boolean;
    /** Resolve effects on the in-hand card that pay a cost to reduce this digivolution. */
    prepareDigivolveCost?(state: GameState, seat: Seat, target: Permanent, evolving: CardInstance, into: CardDefinition): Promise<void>;
    /** Potential optional reduction, used only to avoid rejecting an otherwise-affordable digivolve. */
    potentialInteractiveDigivolveReduction?(state: GameState, seat: Seat, target: Permanent, into: CardDefinition, baseAsDigimon?: CardDefinition): number;
    /** Prompt for and pay optional costs immediately before paying this digivolve's memory cost. */
    activateInteractiveDigivolveReduction?(state: GameState, seat: Seat, target: Permanent, into: CardDefinition, evolvingInstanceId: string, baseAsDigimon?: CardDefinition, remainingCost?: number): Promise<number>;
    /**
     * Whether the evolving instance's color requirement is currently waived
     * (WaiveColorRequirement). Optional: when absent no waiver applies. When true, the EvoCost
     * is matched on level alone (the base's color is ignored) — the minimal observable consumer
     * of the color-waiver store at the digivolve site (CONTEXT.md LOCKED Q3). The engine binds
     * this to `continuous.hasColorWaiver(instance.instanceId)`.
     */
    colorWaived?(state: GameState, instance: CardInstance): boolean;
    /**
     * The base permanent's complete EFFECTIVE color set for the EvoCost color test: printed
     * colors or the colors an original-color rewrite imposed (EX13-031 "white"), plus any
     * "also treated as <color>" grant (KB BT3-040 Q1075). Optional: when absent
     * only the printed colors gate the EvoCost. The engine binds this to
     * `effectiveColorsOf(permanent)`.
     */
    derivedBaseColors?(state: GameState, permanent: Permanent): readonly CardColor[];
    effectiveBaseDefinition?(state: GameState, permanent: Permanent): CardDefinition;
    /** Effective kinds before evolution, including effects that treat a Tamer as a Digimon. */
    effectiveBaseKinds?(state: GameState, permanent: Permanent): readonly CardKind[];
    /**
     * Whether `evolving` is an ALLOWED digivolve target for the base `permanent` under every active
     * positive "can only digivolve into [X]" constraint (EX10-035 digivolveExceptInto). Optional:
     * when absent no constraint applies (the base rule). Returns false to reject the digivolve. The
     * engine binds this to `continuous.digivolveIntoAllowed(permanent, definitionOf(evolving))`.
     */
    digivolveIntoAllowed?(state: GameState, permanent: Permanent, evolving: CardInstance): boolean;
    digivolveBaseRestricted?(state: GameState, permanent: Permanent, evolving: CardInstance): boolean;
    /**
     * Whether a "Digimon can't digivolve" rule stops the Tamer `permanent` digivolving as if it is
     * the Digimon `asDigimon` (KB Q1157).
     */
    digivolveLockedAsDigimon?(state: GameState, permanent: Permanent, asDigimon: CardDefinition): boolean;
    /**
     * Whether an alternate requirement's non-memory `placementCost` can currently be paid
     * (>= count matching cards across its `from` zones for `seat`). Consulted in validation
     * ONLY when the chosen path is an alternate requirement carrying a `placementCost`. Absent
     * => treated as payable (no placement gate; keeps the digivolve unit tests minimal). The
     * engine binds this to a generic counter over hand/trash. (BT7-112.)
     */
    alternatePlacementPayable?(state: GameState, seat: Seat, requirement: DigivolutionRequirement): boolean;
    /**
     * Pay an alternate requirement's `placementCost`: return `count` matching cards from its
     * `from` zones to the BOTTOM of the deck. `evolving` is the card being digivolved (still in
     * hand at payment time) — it is never placement material, and gives interactive
     * implementations their prompt context (KB BT7-112 Q1691: the player chooses which cards to
     * place and their order). Returns true when paid. Consulted in apply ONLY for an alternate
     * path carrying a `placementCost`. Absent => treated as paid.
     */
    payAlternatePlacement?(state: GameState, seat: Seat, requirement: DigivolutionRequirement, evolving: CardInstance): Promise<boolean>;
    /**
     * Whether a Burst Digivolve requirement's `burstDigivolve` Tamer-return cost can currently be
     * paid (a battle-area permanent named in `returnTamerNamesExact` controlled by `seat` exists).
     * Consulted in validation ONLY when the chosen path carries `burstDigivolve` (§8-3-3-2). Absent
     * => treated as payable.
     */
    burstDigivolveTamerPayable?(state: GameState, seat: Seat, requirement: DigivolutionRequirement): boolean;
    /**
     * Pay a Burst Digivolve requirement's Tamer-return cost (§8-3-3-2): return the matching
     * battle-area Tamer permanent the controller picks to hand BEFORE the digivolve cost is paid.
     * Returns true when paid. Consulted in apply ONLY for a path carrying `burstDigivolve`.
     * Absent => treated as paid.
     */
    payBurstDigivolveTamer?(state: GameState, seat: Seat, requirement: DigivolutionRequirement, evolving: CardInstance): Promise<boolean>;
    /**
     * A base-GRANTED digivolution path for digivolving `evolving` onto `base`: the reverse of the
     * normal model, sourced from a static effect on the BASE permanent that lets a specific card in
     * hand digivolve onto it for a fixed cost, ignoring the printed color/level requirement (ST7-03
     * "[Gallantmon] onto this Guilmon", BT6-060 "[Three Musketeers] Digimon onto this"). Returns the
     * granted cost when the base offers a path whose target predicate matches `evolving` AND whose
     * activation condition currently holds; undefined otherwise. The engine binds this to the
     * BASE_GRANTED_DIGIVOLVE table + a live condition/battle-area check. Absent => no such path.
     */
    baseGrantedDigivolve?(state: GameState, seat: Seat, base: Permanent, evolving: CardDefinition, sourceZone?: ZoneRef): {
        cost: number;
    } | undefined;
    /**
     * Whether `evolving`'s printed keyword waives this digivolve's memory cost entirely
     * (＜Blast Digivolve＞/＜Blast DNA Digivolve＞, Comprehensive Rules §16-26-1/§16-31-1: "digivolve
     * ... without paying the cost" — the printed digivolution requirement (EvoCost/altRequirement
     * match) still applies, only the memory payment is waived). Optional: when absent no waiver
     * applies. The engine binds this to `hasBlastDigivolveKeyword(instance.cardId)`.
     */
    costWaived?(state: GameState, instance: CardInstance): boolean;
    /** Whether the defending seat currently owns the open Counter Timing window for Blast Digivolve. */
    blastWindowAllowed?(state: GameState, seat: Seat): boolean;
    /**
     * The POTENTIAL ＜Digisorption -N＞ cost reduction available when digivolving into `intoCardId`
     * (Comprehensive Rules §16-10): N when the card has ＜Digisorption＞ AND a Digimon is currently
     * suspendable to pay it (the controller's own Digimon, or — while an eligible redirector like
     * BT3-056 is on the controller's battle area — an opponent's Digimon), else 0. Used by the
     * affordability gate so a digivolve that is legal ONLY with the reduction is not rejected.
     * Pure read — does NOT prompt or suspend. Absent => no ＜Digisorption＞ path (base rule).
     */
    digisorptionReduction?(state: GameState, seat: Seat, intoCardId: string): number;
    /**
     * Interactively pay a ＜Digisorption＞ suspend for the digivolve into `intoCardId`: prompt the
     * controller, and on accept suspend 1 eligible Digimon (their own, or an opponent's via the
     * BT3-056 redirect), firing the suspend's `whenSuspended` window. Returns the cost reduction
     * actually obtained (N when a suspend was paid, 0 when declined or none available). Run in
     * apply, BEFORE the evolving card is stacked and before the memory cost is paid (the
     * digivolution is declared but not complete). Absent => no reduction (base rule).
     */
    payDigisorption?(state: GameState, seat: Seat, into: CardInstance, target: Permanent): Promise<number>;
    /**
     * Resolve mandatory "when this Digimon would digivolve" bodies after declaration and
     * before any digivolution cost is paid (BT8-024, KB Q1714). The target is still the
     * pre-digivolution permanent, so self-anchored reactions can inspect their printed source.
     */
    fireWouldDigivolve?(state: GameState, seat: Seat, permanent: Permanent, into: CardDefinition): Promise<void>;
    /**
     * Hold the watchers triggered while the declared digivolution is paid for (interrupt, placement
     * and ＜Digisorption＞ costs). They activate once it completes, in one batch with its
     * [When Digivolving] effects (KB Q3999), or right after an attempt that fails.
     */
    holdCostTriggers?(): DigivolveCostTriggers;
    /** Draw `n` cards for `seat` (source rule implementation(owner, n).Draw()). */
    draw(state: GameState, seat: Seat, n: number): Promise<CardInstance[]>;
    /** Reapply duration-scoped DP modifiers after the evolving top changes its printed base DP. */
    recomputeDP?(state: GameState, permanentId: string): void;
    /** Move duration-scoped effects granted to the Digimon onto its new top card. */
    reanchorGrantedEffects?(priorTopInstanceId: string, newTopInstanceId: string): void;
    /**
     * Fire the When Digivolving timing for the just-digivolved permanent through the
     * effect stack (subsystem: effect-stack-resolution). Async because resolution may
     * await player decisions (ARCHITECTURE.md section 5).
     */
    fireWhenDigivolving(state: GameState, seat: Seat, permanent: Permanent, previousLevel?: number, baseWasDigimon?: boolean, isDnaDigivolve?: boolean): Promise<void>;
    /** Optional narration hook (server -> client event log). */
    emit?: (event: DigivolveEvent) => void;
}
export interface DigivolveCostTriggers {
    /** Stop holding; watchers triggered from now on activate as usual. */
    stopHolding(): void;
    /** Activate the held watchers once, folded into `window`'s own triggers when one is given. */
    activate(window?: () => Promise<void>): Promise<void>;
}
/** Events this action narrates (subset of @aegis/shared ServerEvent). */
export type DigivolveEvent = Extract<ServerEvent, {
    kind: "digivolved" | "memoryChanged" | "cardsMoved";
}>;
/** What applyDigivolve produced (for the caller / tests / event log). */
export interface DigivolveOutcome {
    permanentId: string;
    newTopCardId: string;
    /** The card pushed under the new top (the immediate digivolution source). */
    priorTopInstanceId: string;
    cost: number;
    drawnInstanceIds: string[];
    /** Suspended state carried from base to the new top. */
    carriedSuspended: boolean;
}
/**
 * The loose cards (hand/trash, per the requirement's `from` zones) that satisfy an alternate
 * requirement's `placementCost` predicate: a card whose kind is in `kinds` OR that carries a
 * trait in `traits` (BT7-112: Tamer cards OR [Hybrid]-trait cards). Hand is enumerated before
 * trash so the deterministic server pick is stable.
 */
export declare function alternatePlacementCards(state: GameState, seat: Seat, requirement: DigivolutionRequirement): CardInstance[];
/**
 * Evaluate the live gates attached to an alternate digivolution requirement. Every
 * digivolution through the path must pass them, whether a player declares it or an effect
 * performs it (KB BT2-111 Q1043, BT7-112 Q1686, BT14-101 Q2484).
 */
export declare function alternateRequirementAvailable(state: GameState, seat: Seat, permanent: Permanent, requirement: DigivolutionRequirement): boolean;
/**
 * Validate a digivolve intent against current authoritative state. Pure: mutates
 * nothing. Checks run in the API-CONTRACT order (seat/turn/phase -> open-decision
 * -> legality), rejecting with a stable reason on the first failure.
 *
 * `requireMainPhase` defaults to true (digivolve is a Main-phase verb). The
 * target permanent may be in the battle area or the breeding area; both are
 * legal digivolve targets during the Main phase.
 */
export declare function validateDigivolve(state: GameState, seat: Seat, intent: DigivolveIntent, deps: Pick<DigivolveDeps, "maxAffordable" | "adjustedDigivolveCost" | "deferAffordabilityForWouldDigivolve" | "colorWaived" | "derivedBaseColors" | "effectiveBaseDefinition" | "digivolveIntoAllowed" | "digivolveBaseRestricted" | "digivolveLockedAsDigimon" | "effectiveBaseKinds" | "alternatePlacementPayable" | "burstDigivolveTamerPayable" | "digisorptionReduction" | "potentialInteractiveDigivolveReduction" | "grantedBaseExactNames" | "baseGrantedDigivolve" | "costWaived" | "blastWindowAllowed">, options?: {
    deferAffordability?: boolean;
}): DigivolveCheck;
/**
 * Apply a digivolve. Validates first (so it is safe to call directly), then mutates
 * authoritative state in the source order:
 *
 *   1. capture the base permanent's suspended state (documented behavior
 *      `oldIsTapped_playCard = permanent.IsSuspended`),
 *   2. remove the evolving card from hand and stack it onto the permanent — the
 *      prior top slides under the new top (`AddCardSource`),
 *   3. recompute base/current DP from the new top card's definition,
 *   4. carry the suspended state onto the new top (documented behavior restore
 *      `permanent.IsSuspended = permanent.oldIsTapped_playCard`),
 *   5. pay the digivolve cost (moves the shared memory gauge),
 *   6. draw 1 (`DigivolveCount_ThisTurn++` then rule implementation(owner, 1)),
 *   7. fire When Digivolving through the effect stack.
 *
 * Steps 5-7 are delegated to injected deps. Returns a structured outcome, or a
 * rejection if validation fails. Async because step 7 can await player decisions.
 */
export declare function applyDigivolve(state: GameState, seat: Seat, intent: DigivolveIntent, deps: DigivolveDeps): Promise<{
    ok: false;
    reason: DigivolveRejection;
} | {
    ok: true;
    outcome: DigivolveOutcome;
}>;
/**
 * Minimal interface digivolve needs from the shared memory gauge — the faithful
 * `Player.MaxMemoryCost` query and the cost payment. The canonical implementation
 * is the `memory-gauge` subsystem (MemoryGauge.ts: `maxCostFor` / `pay`), which
 * uses the documented turn-relative convention. Adapting it here (rather than
 * re-deriving the math) means digivolve cannot drift from the gauge's model.
 */
export interface MemoryPort {
    maxCostFor(seat: Seat): number;
    pay(seat: Seat, cost: number): void;
}
/**
 * Build the memory portion of DigivolveDeps from anything satisfying MemoryPort
 * (in practice a MemoryGauge instance). Keeps digivolve decoupled from the gauge's
 * concrete class while delegating all memory math to its single owner.
 */
export declare function memoryDepsFromGauge(gauge: MemoryPort): Pick<DigivolveDeps, "maxAffordable" | "payMemory">;
/** Convenience: a card id is a Digimon (for callers building decision candidate lists). */
export declare function isDigivolveCandidate(cardId: string): boolean;
/** The When Digivolving timing window this action fires (re-exported for callers). */
export declare const DIGIVOLVE_TIMING = EffectTiming.WhenDigivolving;
//# sourceMappingURL=digivolve.d.ts.map
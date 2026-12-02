import type { RuntimeReferenceRegistry } from "#api/engine/snapshot/RuntimeReferenceRegistry";
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
import type { ModifierLedgerState } from "#api/engine/effects/ModifierLedgerState";
import type { RuntimeCallbackRegistry } from "#api/engine/snapshot/RuntimeCallbackRegistry";
import type { RuntimeGraphSnapshot } from "#api/engine/snapshot/RuntimeGraphSnapshot";
import { EffectDuration, type CardDefinition, type GameState, type FieldEffectView, type Permanent, type Seat } from "@aegis/shared";
/**
 * Duration-scoped modifier ledger (subsystem: effect-primitives).
 *
 * Some effect verbs apply a change that lasts for a bounded window rather than
 * mutating a single schema field once: a DP buff "until the end of your opponent's
 * turn" (`modifyDP`), a Piercing grant "until end of battle" (`grantPierce`), and a
 * continuous digivolve-cost adjustment (`changeEvoCost`). The synchronized schema
 * (Permanent) stores only the *resolved* value the client renders (`currentDP`); the
 * set of active modifiers that produced it is server-only bookkeeping and lives here.
 *
 * This mirrors the source model precisely: in the documented rules a temporary effect was appended
 * to a per-permanent list keyed by its duration — `Permanent.UntilOpponentTurnEndEffects`,
 * `UntilOwnerTurnEndEffects`, `UntilEachTurnEndEffects`, the battle/attack-scoped lists,
 * etc. (documented behavior) — and `the engine` removed the matching list at each boundary
 * (EndTurnProcess / end-of-battle / unsuspend). `currentDP` is recomputed from `baseDP`
 * plus the live DP modifiers, the analogue of the source stat recompute.
 *
 * Scope of this module (deliberately minimal, matching the `core` effect-primitives
 * subsystem): it OWNS the modifier store, the `currentDP` recompute, and the
 * boundary sweep. It does NOT implement a full continuous-recompute engine that
 * reacts to every state change; the consumers live elsewhere:
 *   - `changeEvoCost` adjustments are recorded here and read by the digivolve
 *     action via `GameEngine.digivolveDeps`'s `adjustedDigivolveCost`, which calls
 *     `evoCostFor`.
 *   - `grantPierce` is recorded here and read by combat via
 *     `GameEngine`'s `hasPierce` hook, consumed in `combat/controller.ts`'s
 *     post-win Piercing step.
 *
 * Pure with respect to game rules: it never advances the game. Everything it mutates
 * is either its own store or the derived `currentDP` mirror of a permanent.
 */
/** A duration-bounded DP delta applied to one permanent. */
export interface DpModifier {
    permanentId: string;
    delta: number;
    duration: EffectDuration;
    /** Card instance whose continued presence sustains this modifier. */
    sourceInstanceId?: string;
    /** Controller and card kinds of the effect that produced this delta. */
    sourceSeat?: Seat;
    sourceKinds?: string[];
    /** Ignore only the canonical opponent-turn end already in progress. */
    skipsCurrentOpponentTurnEnd?: boolean;
    /**
     * An opposing effect produced this delta. A reduction stays recorded while the target is
     * DP-immune and applies once that protection ends (Q6841 family, BT20-060 vs BT26-029).
     */
    byOpponentEffect?: boolean;
    /**
     * True when this delta was produced by a PERSISTENT (static / `EffectTiming.None`)
     * effect rather than a one-shot triggered effect. The continuous-recompute pass
     * (GameEngine.recomputeContinuousEffects) clears every continuous modifier and
     * re-derives them by re-firing the static effects, so it must be able to drop only
     * the continuous tier and leave one-shot, duration-scoped modifiers (a `[When
     * Attacking]` +1000 DP for the turn) untouched. A one-shot modifier expires by its
     * own `duration` boundary, never by the recompute sweep.
     */
    continuous?: boolean;
}
/** A duration-bounded DP delta applied to every current and future Digimon of a player. */
export interface PlayerDpModifier {
    sourceCardId?: string;
    effectText?: string;
    seat: Seat;
    delta: number;
    duration: EffectDuration;
    /** Controller of the effect that owns the duration frame; defaults to the affected seat. */
    ownerSeat?: Seat;
    /** Controller and card kinds of the effect that produced this player-wide delta. */
    sourceSeat?: Seat;
    sourceKinds?: string[];
    /** Ignore only the opponent-turn end already in progress. */
    skipsCurrentOpponentTurnEnd?: boolean;
    /**
     * Live target filter ("all of your opponent's suspended Digimon"): the delta applies only
     * while a permanent matches, so later entrants and permanents that start or stop matching
     * are re-read on every continuous recompute.
     */
    matches?: (permanentId: string) => boolean;
}
/**
 * A duration-bounded ABSOLUTE base-DP override on one permanent (the "treated as
 * having N DP" / "change the original DP to N" family). Unlike a {@link DpModifier},
 * which is a signed delta summed onto the base, an override REPLACES the base DP that
 * deltas then sum onto. When several overrides are active on the same permanent the
 * highest `activatedAt` (most recently applied) wins; KB BT22-007 Q4865.
 */
export interface BaseDpOverride {
    permanentId: string;
    value: number;
    activatedAt: number;
    duration: EffectDuration;
    /** True when produced by a persistent (static) effect — see DpModifier.continuous. */
    continuous?: boolean;
    /** Controller and card kinds of the effect that produced this override. */
    sourceSeat?: Seat;
    sourceKinds?: string[];
    /**
     * The top card the override was applied to. When the top changes to a card that prints no DP,
     * the override lapses for good (KB BT18-039 Q2964); a new top with DP inherits the anchor.
     */
    anchorInstanceId?: string;
    /**
     * An "is also treated as a Digimon with N DP" treatment of a card that is not natively a
     * Digimon. A persistent treatment keeps overwriting later triggered ones (KB BT25-104 Q6503).
     */
    treatsAsDigimon?: boolean;
}
/**
 * A duration-bounded "can't have less than N DP" floor on one permanent (EX11-070's
 * delta) it is a CLAMP: the permanent's computed DP (base override + summed deltas) is raised
 * up to the floor AFTER all changes are applied (KB Q5941). Several floors may coexist; the
 * HIGHEST wins. Produced by a persistent (static) effect, so it carries `continuous` and is
 * re-derived each continuous-recompute pass.
 */
export interface MinDpFloor {
    permanentId: string;
    floor: number;
    duration: EffectDuration;
    /** True when produced by a persistent (static) effect — see DpModifier.continuous. */
    continuous?: boolean;
}
/** A duration-bounded Piercing grant on one permanent. */
export interface PierceGrant {
    permanentId: string;
    duration: EffectDuration;
    /** True when produced by a persistent (static) effect — see DpModifier.continuous. */
    continuous?: boolean;
}
/**
 * What a digivolve-cost adjustment's predicate is evaluated against: the BASE
 * permanent being digivolved, plus (when known) the DEFINITION of the card being
 * digivolved INTO. The `into` definition is what lets a "when digivolving INTO this
 * card …" effect (documented behavior `CardSourceCondition: cardSource == card`, e.g. BT7-040 /
 * BT11-059) match only the digivolve that targets it, rather than every digivolve
 * onto a matching base. Base-keyed reductions ("your green Digimon digivolve for 1
 * less", BT7-089) ignore `into`. It is `undefined` at non-cost-query call sites.
 */
export interface EvoCostMatch {
    target: Permanent;
    into?: CardDefinition;
}
/**
 * A continuous digivolve-cost adjustment: while active, any digivolve matching
 * `match` is `delta` less (or `setFixed` to an absolute cost). The predicate is
 * evaluated against live state by whoever consumes the adjustment.
 */
export interface EvoCostAdjustment {
    id: number;
    /** Destination card whose intrinsic hand-resident reduction this IR modifier implements. */
    intrinsicCardId?: string;
    /** Stable compiled-effect identity used to collapse duplicate hand copies at query time. */
    intrinsicEffectKey?: object;
    match: (m: EvoCostMatch) => boolean;
    delta: number;
    setFixed: boolean;
    /** True for "the next time" modifiers; removed when a matching digivolve is applied. */
    once?: boolean;
    /** Side effect to run exactly when a once modifier is consumed by a real cost payment. */
    onConsume?: (match: EvoCostMatch) => void;
    /** True when produced by a persistent (static) effect — see DpModifier.continuous. */
    continuous?: boolean;
    /**
     * Expiry boundary (WR-01 fix). A one-shot triggered activation (a `[Your Turn]`
     * BeforePayCost/WhenDigivolving suspend-to-reduce-cost effect, e.g. RB1-034,
     * BT4-095) has no caller-supplied duration — `changeEvoCost` takes none — so
     * `addEvoCostAdjustment` defaults it to `UntilEachTurnEnd` and `sweep()` expires it
     * at the next turn-end boundary, matching how one-shot `DpModifier`s already expire.
     * A CONTINUOUS adjustment (from the static-recompute pass) instead gets `Permanent`
     * (never boundary-swept) because its lifecycle is owned exclusively by
     * `clearContinuous()`, which re-derives it every recompute pass — see `continuous`.
     */
    duration: EffectDuration;
}
/**
 * A continuous play/use-cost adjustment: while active, the play (or use) cost of any
 * card definition matching `match` is reduced by `delta` (or set to `setFixed`). The
 * `rule implementation` / `MandatorySelfPlayCostReduction` play-cost static forms (the
 * digivolution-cost form lives in EvoCostAdjustment). Keyed by source like EvoCost
 * adjustments; the continuous-recompute pass owns its lifecycle.
 */
export interface PlayCostAdjustment {
    id: number;
    /** Card and compiled action for a hand-resident reduction of that card's own cost. */
    intrinsicCardId?: string;
    intrinsicEffectKey?: object;
    /** Which card definitions (and whose) the adjustment applies to. */
    match: (def: PlayCostFacts) => boolean;
    delta: number;
    setFixed: boolean;
    continuous?: boolean;
    /** Expiry boundary — see {@link EvoCostAdjustment.duration}; same one-shot-vs-continuous split. */
    duration: EffectDuration;
}
/** The card facts a PlayCostAdjustment matcher reads (definition + the controller paying). */
export interface PlayCostFacts {
    def: CardDefinition;
    controllerSeat: Seat;
    permanentId?: string;
}
/**
 * The turn/battle boundaries at which durations expire. The engine's
 * TurnStateMachine `clearDurations(boundary)` hook calls `sweep(state, boundary)`;
 * combat calls it at end-of-battle/attack. Names mirror the source
 * `EffectDuration` windows so the mapping is one-to-one.
 */
export type DurationBoundary = "ownerTurnEnd" | "opponentTurnEnd" | "eachTurnEnd" | "endAttack" | "endBattle" | "ownerActivePhase" | "nextUntap";
type SnapshotParams = {
    callbacks?: RuntimeCallbackRegistry;
    objects?: RuntimeObjectRegistry;
    references?: RuntimeReferenceRegistry;
};
type RestoreParams = {
    snapshot: RuntimeGraphSnapshot;
    callbacks?: RuntimeCallbackRegistry;
    objects?: RuntimeObjectRegistry;
    references?: RuntimeReferenceRegistry;
};
export declare class ModifierLedger {
    private dpModifiers;
    private playerDpModifiers;
    private baseDpOverrides;
    private minDpFloors;
    private pierceGrants;
    private evoCostAdjustments;
    private playCostAdjustments;
    private durationOwners;
    private battleScopes;
    getRuntimeState(): ModifierLedgerState;
    snapshot({ callbacks, objects, references }?: SnapshotParams): RuntimeGraphSnapshot;
    restore({ snapshot, callbacks, objects, references }: RestoreParams): void;
    restoreRuntimeState(state: unknown): void;
    beginBattleScope(scopeId: number): void;
    endBattleScope(scopeId: number): void;
    private allEntries;
    private expiresAt;
    private baseDpOverrideSeq;
    /** Activation order of continuous overrides dropped by the last recompute, reused on re-add. */
    private recomputedOverrideActivations;
    private evoCostSeq;
    private playCostSeq;
    private continuous?;
    private currentAttackerId?;
    /** Wire the continuous ledger for cost-reduction prohibition checks. */
    bindContinuous(ledger: import("./continuous.js").ContinuousEffectLedger, currentAttackerId?: () => string | undefined): void;
    /**
     * Record a DP delta on `permanentId` for `duration` and immediately recompute
     * that permanent's `currentDP`. Returns the modifier so a caller could later
     * remove it (e.g. a "remove this effect" trigger), mirroring the source pattern
     * where the rule implementation kept a handle to the effect it added to the list.
     */
    addDpModifier(state: GameState, permanentId: string, delta: number, duration: EffectDuration, opts?: {
        continuous?: boolean;
        sourceInstanceId?: string;
        sourceSeat?: Seat;
        sourceKinds?: string[];
        skipsCurrentOpponentTurnEnd?: boolean;
        byOpponentEffect?: boolean;
    }): DpModifier;
    fieldEffectViews(seat: Seat): FieldEffectView[];
    heldDpEffectViews(state: GameState, permanent: Permanent): FieldEffectView[];
    /** Record a player-wide DP delta and immediately refresh all current affected Digimon. */
    addPlayerDpModifier(state: GameState, seat: Seat, delta: number, duration: EffectDuration, opts?: {
        sourceCardId?: string;
        effectText?: string;
        ownerSeat?: Seat;
        sourceSeat?: Seat;
        sourceKinds?: string[];
        skipsCurrentOpponentTurnEnd?: boolean;
        matches?: (permanentId: string) => boolean;
    }): PlayerDpModifier;
    /**
     * Re-read every player-wide modifier against the live board. A filter can start or stop
     * matching without any DP event (a Digimon suspends, gains a keyword, digivolves), and a
     * Digimon that enters later is affected too (Comprehensive Rules 15-11-2-2), so the continuous
     * recompute calls this after the other tiers are rebuilt.
     */
    recomputeFilteredPlayerDp(state: GameState): void;
    /** Active DP modifiers on a permanent (server-only; for tests/diagnostics). */
    dpModifiersOf(permanentId: string): readonly DpModifier[];
    /** Sum of active DP deltas on a permanent. */
    dpDeltaOf(permanentId: string, state?: GameState, includeContinuous?: boolean): number;
    /** A `dpImmune` gate may have opened or closed: refresh every permanent carrying a reduction. */
    refreshReducedDp(state: GameState): void;
    private progressSuppresses;
    private dpModifierIsSuppressed;
    /**
     * Return the prior continuous contribution to a permanent's resolved DP. This includes
     * continuous deltas, absolute base-DP overrides, and minimum-DP floors by comparing the
     * resolved value with a projection that excludes only the continuous entries. The projection
     * is taken before clearContinuous(), so a changed printed/base value can still be re-seeded
     * against the fresh baseline in the next pass.
     */
    continuousDpSeed(state: GameState, permanentId: string): number;
    /** Whether this permanent currently has a continuous DP-layer entry to carry forward. */
    hasContinuousDp(permanentId: string): boolean;
    private nonContinuousDp;
    private playerDpDeltaOf;
    private playerDpModifierIsSuppressed;
    /**
     * Record an absolute base-DP override on `permanentId` for `duration` and
     * immediately recompute that permanent's `currentDP`. Each override carries a
     * monotonic `activatedAt` so {@link baseDpOf} can pick the most recently applied
     * one when several coexist (KB BT22-007 Q4865). A continuous override re-derived by
     * the recompute pass keeps its first activation. Returns the override so a caller
     * could later remove it.
     */
    addBaseDpOverride(state: GameState, permanentId: string, value: number, duration: EffectDuration, opts?: {
        continuous?: boolean;
        sourceSeat?: Seat;
        sourceKinds?: string[];
        treatsAsDigimon?: boolean;
    }): BaseDpOverride;
    /**
     * The base DP a permanent's `currentDP` is computed from: the value of the most
     * active override, or the permanent's printed `baseDP` when no override is active.
     * The latest activation wins (KB BT22-007 Q4865), except that a live continuous
     * "treated as a Digimon" treatment outranks triggered overrides (BT25-104 Q6503).
     */
    private baseDpOf;
    /**
     * KB BT18-039 Q2964: an original-DP change stops applying once the Digimon's top card becomes
     * a card without DP. The anchor is the top card the override last applied to, so a Digi-Egg or
     * Tamer that was given DP directly (Mother Eater, a Tamer treated as a Digimon) keeps it.
     */
    private baseDpOverrideStillApplies;
    /** Drop overrides whose top card lost its DP and move the rest onto the current top card. */
    private reanchorBaseDpOverrides;
    /** Active rewritten base DP, excluding the physical card's printed fallback. */
    baseDpOverrideOf(permanent: Permanent): number | undefined;
    private baseDpOverrideIsSuppressed;
    /**
     * Comprehensive Rules §4-2-4: "A Digimon gets the link DP value on its link card." Each
     * card plugged into `permanent.linked` contributes its own printed `linkDp` (extracted onto
     * `CardDefinition.linkDp`, e.g. BT21-009's 2000) as a flat bonus on top of base DP — summed
     * across every link card the permanent currently holds, since a Digimon can hold more than
     * one (`<Link +N>`).
     */
    private linkDpOf;
    /** Active base-DP overrides on a permanent (server-only; for tests/diagnostics). */
    baseDpOverridesOf(permanentId: string): readonly BaseDpOverride[];
    /**
     * Record a "can't have less than `floor` DP" clamp on `permanentId` for `duration` and
     * immediately recompute its `currentDP` (EX11-070's inherited rule implementation). The clamp is
     * applied AFTER all +/- changes (KB Q5941), so it must live in the DP-calc layer rather than as
     * a delta. Returns the floor entry so a caller could later remove it.
     */
    addMinDpFloor(state: GameState, permanentId: string, floor: number, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }): MinDpFloor;
    /**
     * The HIGHEST active min-DP floor on a permanent, or `undefined` when none applies. Several
     * floors may coexist (two sources each granting "can't have less than 1000 DP"); the highest
     * binds (a stricter floor never lowers a looser one).
     */
    private minDpFloorOf;
    /** Active min-DP floors on a permanent (server-only; for tests/diagnostics). */
    minDpFloorsOf(permanentId: string): readonly MinDpFloor[];
    /**
     * Recompute and write `currentDP = base + link DP + sum(active DP deltas)` for one
     * permanent, where `base` is the active base-DP override (latest wins) or the
     * permanent's printed `baseDP`, and "link DP" is the sum of every link card's printed
     * `linkDp` (CR §4-2-4, {@link linkDpOf}). Clamps at 0: a Digimon's DP is never negative
     * (source stat reads floor at 0). The KB-mandated order is override-replaces-base,
     * then deltas sum on top (Q4864: 16000-3000=13000; Q1057: 1000-1000=0 → deletion).
     * The engine calls this after `baseDP` changes (e.g. digivolve) too, so a buff that
     * outlives a digivolution stays applied to the new base.
     */
    recomputeDP(state: GameState, permanentId: string): void;
    /**
     * Apply the active min-DP floor (EX11-070 Q5941) to an after-all-changes DP value, then the
     * base 0-clamp. The floor is applied AFTER deltas are summed, so a Digimon reduced below the
     * floor is raised back to it (5000 +2000 −7000 → 0 → clamped to 1000). With no floor, DP simply
     * floors at 0 (a stat read never shows negative DP). A floor of 1000 supersedes the 0-clamp.
     */
    private applyDpFloor;
    /**
     * The DP a permanent would have (`base + sum(active deltas)`), with the min-DP floor applied
     * but NOT the 0-clamp — it may be negative. `currentDP` floors at 0 (a stat read never shows
     * negative DP), but the state-based-action rule check needs the (floor-adjusted) value to
     * raw value (documented behavior `IsNotHavingDP` / `IsDigimonLackDP`). The EX11-070 floor (Q5941)
     * IS a real DP change that the deletion check observes: a floored Digimon driven below the floor
     * sits AT the floor (≥1000), so it is neither trashed nor deleted. Returns 0 when unknown.
     */
    rawDp(state: GameState, permanentId: string): number;
    /** Grant Piercing to a permanent for a duration (read by combat at battle outcome). */
    addPierceGrant(permanentId: string, duration: EffectDuration, opts?: {
        continuous?: boolean;
        durationOwnerSeat?: Seat;
    }): PierceGrant;
    /**
     * Whether a permanent currently has Piercing from any active grant. Consumed by
     * resolveDigimonBattle (combat/controller.ts): a winning piercing attacker that
     * deleted the defending Digimon performs the defending player's security check.
     */
    hasPierce(permanentId: string): boolean;
    /**
     * Record a digivolve-cost adjustment. Returns its id for removal. A CONTINUOUS
     * adjustment (`opts.continuous`, from the static-recompute pass) never expires by
     * boundary sweep — only `clearContinuous()` removes it. A one-shot adjustment (a
     * triggered `[Your Turn]`/`[When Digivolving]` suspend-to-reduce activation) has no
     * caller-supplied duration, so it defaults to `UntilEachTurnEnd`: it survives long
     * enough for the digivolve it was granted for (which resolves synchronously in the
     * same effect run) but does not become a permanent global reduction that stacks
     * across activations (WR-01).
     */
    addEvoCostAdjustment(match: (m: EvoCostMatch) => boolean, delta: number, setFixed: boolean, opts?: {
        continuous?: boolean;
        once?: boolean;
        onConsume?: (match: EvoCostMatch) => void;
        intrinsicCardId?: string;
        intrinsicEffectKey?: object;
    }): EvoCostAdjustment;
    /**
     * Record a play/use-cost adjustment ("reduce the play cost of your Digimon by N",
     * "increase the cost of your opponent's next Digimon by N"). Returns its id for
     * removal. Consumed by `playCostFor` in the play-card / option-use cost calculation.
     * Duration defaults the same way as {@link addEvoCostAdjustment}: `Permanent` when
     * continuous (owned by `clearContinuous()`), else `UntilEachTurnEnd` so a one-shot
     * activation (EX5-043's `[When Digivolving]`/`[Main]` play-cost reduction) does not
     * outlive the turn it was granted on (WR-01).
     */
    addPlayCostAdjustment(match: (def: PlayCostFacts) => boolean, delta: number, setFixed: boolean, opts?: {
        continuous?: boolean;
        intrinsicCardId?: string;
        intrinsicEffectKey?: object;
    }): PlayCostAdjustment;
    identityMark(): {
        evoCost: number;
        playCost: number;
    };
    continuousIdentitiesWithin(from: {
        evoCost: number;
        playCost: number;
    }, until: {
        evoCost: number;
        playCost: number;
    }): boolean;
    advanceContinuousIdentities(from: {
        evoCost: number;
        playCost: number;
    }, until: {
        evoCost: number;
        playCost: number;
    }): void;
    /**
     * The play/use cost for a card definition after all active adjustments, given the
     * printed `base` cost. A `setFixed` adjustment REPLACES the base cost (last one set
     * wins); additive deltas then apply ON TOP of the set base (KB BT7-040 Q1568: the
     * SET value is computed first, then other reduction effects subtract from it). With
     * no `setFixed` the deltas apply to the printed base. Never returns below 0 (a cost
     * can't be reduced past zero — Official Rule Manual). Returns `base` unchanged when
     * nothing matches.
     */
    playCostFor(facts: PlayCostFacts, base: number): number;
    /** Remove a previously recorded play-cost adjustment by id (when its source leaves play). */
    removePlayCostAdjustment(id: number): void;
    /**
     * The net digivolve-cost adjustment for `target` from all active adjustments: a
     * `setFixed` adjustment REPLACES the base cost (last one set wins) and any additive
     * deltas then apply ON TOP of it (KB BT7-040 Q1568: the SET value is computed first,
     * then other reduction effects subtract from it), so the folded absolute cost is
     * returned as `{ fixed }`. With no `setFixed` the deltas sum into `{ delta }`.
     * Returns undefined when nothing matches.
     *
     * `into` is the definition of the card being digivolved INTO; it lets a "when
     * digivolving INTO this card" adjustment match only its own digivolve (BT7-040 /
     * BT11-059). When omitted, only base-keyed adjustments can match.
     */
    evoCostFor(target: Permanent, into?: CardDefinition, opts?: {
        consumeOnce?: boolean;
        costDelta?: number;
    }): {
        delta: number;
    } | {
        fixed: number;
    } | undefined;
    /** Whether a live IR modifier already implements this destination's intrinsic reduction. */
    hasIntrinsicEvoCostAdjustment(target: Permanent, into: CardDefinition | undefined): boolean;
    /** Remove a previously recorded evo-cost adjustment by id (when its source leaves play). */
    removeEvoCostAdjustment(id: number): void;
    /**
     * Drop every modifier scoped to permanent `permanentId` (e.g. when it leaves the
     * field). DP modifiers and pierce grants keyed to a gone permanent are dead; this
     * keeps the ledger from leaking. Evo-cost adjustments are keyed to their SOURCE,
     * not a target permanent, so they are not cleared here (their source removes them).
     */
    dropPermanent(permanentId: string): void;
    /** Remove DP modifiers sustained by card instances that have left their source stack. */
    dropSourceInstances(state: GameState, instanceIds: readonly string[]): void;
    /**
     * Expire all modifiers whose duration clears at `boundary` and recompute the DP of
     * every permanent that lost a modifier. `sweepSeat` is the seat the boundary is
     * relative to (whose turn ended / whose active phase began). Mirrors the source
     * the engine duration-list clearing at each timing window. A battle scope limits an
     * end-battle sweep to entries owned by that nested battle; turn and attack sweeps omit it.
     */
    sweep(state: GameState, boundary: DurationBoundary, sweepSeat: Seat, battleScopeId?: number): void;
    /**
     * Drop every CONTINUOUS modifier (those produced by persistent / static effects)
     * and recompute the DP of each permanent that lost one. Called at the start of the
     * engine's continuous-recompute pass (GameEngine.recomputeContinuousEffects) so the
     * static effects can be re-fired from a clean slate without double-applying. One-shot,
     * duration-scoped modifiers (a `[When Attacking]` buff) are kept — they expire only
     * at their own duration boundary via `sweep`.
     */
    clearContinuous(state: GameState): void;
    /** Clear everything (e.g. a fresh match). */
    reset(): void;
}
export {};
//# sourceMappingURL=modifiers.d.ts.map
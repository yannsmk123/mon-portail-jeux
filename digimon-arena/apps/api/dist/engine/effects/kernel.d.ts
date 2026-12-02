import type { UseTrackerSnapshot } from "#api/engine/effects/UseTrackerSnapshot";
import { CardKind, type CardDefinition } from "@aegis/shared";
import type { Effect } from "./Effect.js";
import type { EffectContext } from "./EffectContext.js";
/**
 * The effect-framework kernel: the cross-cutting `CanTrigger` / `CanActivate`
 * logic shared by every effect, plus the per-turn use limit. Keeping it here
 * lets the timing builders (builders.ts) and each card file stay declarative.
 *
 * Pure and side-effect free: every function takes the data it needs. The only
 * mutable piece, the per-turn use ledger, is an explicit object (UseTracker) the
 * engine owns and resets each turn.
 */
/**
 * Records how many times each effect has been used in the current turn. Mirrors
 * `CEntity_EffectController.UseEffectsThisTurn` + `GetUseCountThisTurn`: the source
 * counts uses by `ICardEffect.IsSameEffect`, which is "same source card AND same
 * HashString AND same RootCardEffect". Our analogue of that identity is
 * (source.instanceId, effect.effectKey) — the effectKey is the documented analogue
 * of HashString (PORTING-GUIDE.md section 2), and a given physical card instance is
 * the source. Reset via `resetForNewTurn` at each turn boundary.
 */
export declare class UseTracker {
    private readonly counts;
    snapshot(): UseTrackerSnapshot;
    restore(snapshot: UseTrackerSnapshot): void;
    private static key;
    /** upstream GetUseCountThisTurn(cardEffect). */
    count(instanceId: string, effectKey: string): number;
    /** upstream RegisterUseEffectThisTurn(cardEffect). */
    register(instanceId: string, effectKey: string): void;
    /** upstream RemoveUseEffectThisTurn(cardEffect): undo one recorded use. */
    unregister(instanceId: string, effectKey: string): void;
    /**
     * Drop one instance's uses: CR §3-1-3-1-2 (a card that leaves the field returns as a new
     * card) and CR 8-2-2-1-6 (DNA digivolution resets [X Per Turn] uses). Watcher, replacement
     * and link-cost budgets are not keyed by instance; they are registered under string keys
     * that start with `${instanceId}/`, so those are matched too.
     */
    forgetInstance(instanceId: string): void;
    hasUsesFor(instanceId: string): boolean;
    /** Clear all use counts (called when a new turn begins). */
    resetForNewTurn(): void;
}
/**
 * upstream `isOverMaxCountPerTurn`: an effect is over its limit when the recorded
 * use count this turn is `>= maxPerTurn`. A non-positive `maxPerTurn` means
 * "unlimited" (the source setter ignores values <= 0, leaving the sentinel large
 * number; Effect uses -1 for that). Returns false when there is no limit.
 */
export declare function isOverMaxPerTurn(effect: Effect, tracker: UseTracker, instanceId: string): boolean;
/** The shared host-category contract for live and event-time inherited placement. */
export declare function inheritedDigimonHost({ definition, effectiveKinds, inBattleArea, }: {
    definition: Pick<CardDefinition, "kinds">;
    effectiveKinds: readonly CardKind[];
    inBattleArea: boolean;
}): boolean;
/**
 * Whether this effect's source card is currently placed such that an
 * inherited/linked effect may activate:
 *
 *  - An INHERITED effect's source must be a digivolution card; a LINKED effect's source
 *    must be a linked card. Neither may come from the permanent's top card.
 *  - A NON-inherited, NON-linked effect's source card must BE the permanent's top
 *    card (a stack card's own printed effect does not fire while buried).
 *
 * When a printed source card is not on any permanent (e.g. an explicit hand/trash effect),
 * placement does not gate it. Inherited/linked effects are different: off-field they only
 * remain eligible for the deletion event whose trigger snapshot proves their former role.
 *
 * Continuous "is flipped" / link-membership / on-deletion nuances from the source
 * are deferred to the inherited-effects and advanced-mechanics subsystems.
 */
export declare function passesPlacementGuard(effect: Effect, ctx: EffectContext): boolean;
/**
 * upstream `ICardEffect.CanTrigger`: the effect's own trigger predicate
 * (builders.ts wires this to the timing guard ANDed with the card's `when`),
 * gated by the per-turn use limit. The "game has started" guard from the source is
 * the engine's responsibility (the stack only fires timings during a live match),
 * so it is not duplicated here.
 */
export declare function canTrigger(effect: Effect, ctx: EffectContext, tracker: UseTracker): boolean;
/**
 * upstream `ICardEffect.CanActivate`: per-turn limit, the effect's own activation
 * predicate, and the inherited/linked placement guard. (Disabled-by-other-effect
 * is a static-continuous-effects concern and is layered in there.)
 */
export declare function canActivate(effect: Effect, ctx: EffectContext, tracker: UseTracker): boolean;
/**
 * upstream `ICardEffect.CanUse`: both gates must pass (used for static effects /
 * declarations that have no separate trigger vs activate step).
 */
export declare function canUse(effect: Effect, ctx: EffectContext, tracker: UseTracker): boolean;
//# sourceMappingURL=kernel.d.ts.map
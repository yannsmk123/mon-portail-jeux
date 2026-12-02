import type { EffectContext } from "../../EffectContext.js";
import type { Permanent, Target } from "@aegis/shared";
/**
 * Candidate battle-area permanents matching a target's filter.
 *
 * `includeUnaffectable` (default false, every existing call site): when true, a
 * permanent that is immune to this source's effects is still INCLUDED in the pool —
 * Comprehensive Rules §15-15-5-3: "'Isn't affected by effects' cards can still be
 * chosen for effects ... but it isn't affected by that effect." Only
 * `resolvePermanentTargets` (the target-CHOICE seam) sets this; it separately filters
 * immune permanents back out of the ids it actually returns for the effect to act on,
 * so the immune permanent is choosable but never affected.
 */
export declare function candidatePermanents(ctx: EffectContext, target: Target, opts?: {
    includeUnaffectable?: boolean;
    allowPendingRotationHost?: boolean;
}): Permanent[];
/**
 * Raise a deletion target's printed numeric DP cap by the controller's active
 * DP-deletion-maximum bonus (the consumer side of the subsystem; producers are
 * `DeletionMaxDpModifier`). Per KB Q2721/Q2722 this applies ONLY to a printed numeric
 * `<= N` cap, never a DP-relative threshold (`relativeToSource`/`relativeTo`). A zero
 * bonus (the common case) returns the target unchanged.
 */
export declare function raiseDeletionDpCap(ctx: EffectContext, target: Target): Target;
/**
 * Resolve "choose any number ... whose total DP adds up to N or less" targets.
 *
 * `Target.totalDpCap` predates the dedicated `DeleteByDPBudget` action, but several
 * live card modules still emit it (EX2-011, ST7-12, BT9-094, BT12-014). Treat it as
 * the same aggregate DP-deletion family: the generic deletion-maximum modifier
 * raises the budget (EX2-011 KB Q3296), while a relative DP threshold is irrelevant.
 * The selection is submitted as one aggregate choice and revalidated as a whole. A
 * hostile over-budget response resolves to no targets; it is never reinterpreted as
 * a smaller legal subset chosen on the player's behalf.
 */
export declare function resolveTotalDpCapTargets(ctx: EffectContext, target: Target): Promise<string[]>;
/** Resolve an optional set of permanents whose printed play costs fit one aggregate budget. */
export declare function resolveTotalPlayCostBudgetTargets(ctx: EffectContext, target: Target): Promise<string[]>;
/**
 * Carve the survivor(s) `target.except` spares out of a `count: "all"` mass-delete
 * ("delete all of your opponent's Digimon except 1" — BT20-102, EX11-046). `selector`
 * narrows the except pool via the same superlative machinery `Filter.superlative`
 * already uses (`"highestPlayCost"` ties into `narrowToSuperlative`'s existing
 * no-play-cost-candidates-means-empty-pool rule, KB BT23-024 Q6025/Q6026 / EX11-046
 * Q5895); `"any"` leaves the pool unnarrowed. Interactive when the narrowed pool has
 * more members than `except.count` — mirrors the printed "Choose 1 ..." on both cards.
 * `chooser:"opponent"` routes the survivor decision to the defending player (EX3-063:
 * "your opponent chooses 1 of their Digimon"). Without it, the effect controller chooses.
 */
export declare function resolveExceptSurvivors(ctx: EffectContext, target: Target): Promise<string[]>;
/**
 * Resolve a target to concrete permanentIds, prompting the controller to choose
 * when there are more candidates than the count and the choice is non-trivial.
 * Returns [] when nothing matches.
 */
export declare function resolvePermanentTargets(ctx: EffectContext, target: Target, opts?: {
    /**
     * Extra per-candidate legality the filter alone cannot express, applied BEFORE the
     * prompt so the controller is never offered a pick the verb would then reject
     * server-side (e.g. a digivolve base with no legal card to digivolve into).
     */
    eligible?: (permanentId: string) => boolean;
    /** Keep an immune chosen permanent in the result when the action grants an effect that
     * is checked only when its later trigger activates (Q7060-Q7066). */
    preserveUnaffectableSelection?: boolean;
    allowPendingRotationHost?: boolean;
    /** Let an otherwise fixed-count selection answer an optional processing condition with zero picks. */
    allowDecline?: boolean;
    promptKey?: "digivolveHost";
    askWhenEligibilityNarrows?: boolean;
}): Promise<string[]>;
/**
 * Whether the resolving source can affect a permanent, frozen to this source's identity so
 * a caller may re-ask later (a granted effect checks its recipient when it would trigger,
 * Q4561). A permanent no longer on the field counts as affectable.
 */
export declare function affectabilityBySource(ctx: EffectContext): (permanentId: string) => boolean;
export declare function effectiveTargetCount(ctx: EffectContext, target: Target): number;
/** The top-card instance ids of resolved permanents (for trash/return verbs). */
export declare function topInstanceIds(ctx: EffectContext, permanentIds: string[]): string[];
//# sourceMappingURL=permanents.d.ts.map
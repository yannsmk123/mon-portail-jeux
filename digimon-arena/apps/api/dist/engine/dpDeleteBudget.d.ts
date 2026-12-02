/**
 * Continuous "DP-based deletion budget" bonuses (subsystem: static-continuous-effects) —
 * the producer side of the `AddToDPDeleteBudget` inherited modifier (BT19-011 WarGrowlmon:
 * "[All Turns] Add 3000 to this Digimon's DP deletion effects' maximums."). Unlike
 * {@link DeletionMaxDpLedger} (a printed numeric-cap raiser, owner-wide or self-scoped), this
 * ledger only ever accumulates SELF-scoped: the inherited ability's host permanent (whichever
 * permanent the WarGrowlmon-lineage card is currently stacked under, or WarGrowlmon itself when
 * it is the top card) is the sole key, matching the printed "this Digimon's" wording.
 *
 * Rebuilt from scratch on every continuous recompute (the producer is an `EffectTiming.None`
 * static, re-fired each pass), so it is cleared at the start of
 * {@link GameEngine.recomputeContinuousEffects} — mirrors {@link DeletionMaxDpLedger} exactly.
 */
export declare class DpDeleteBudgetLedger {
    private readonly bySourcePermanent;
    snapshot(): [string, number][];
    restore(snapshot: [string, number][]): void;
    add(sourcePermanentId: string, delta: number): void;
    /** The accumulated DP-delete-budget bonus for `sourcePermanentId` (0 when none was recorded). */
    bonusFor(sourcePermanentId: string): number;
    clear(): void;
}
//# sourceMappingURL=dpDeleteBudget.d.ts.map
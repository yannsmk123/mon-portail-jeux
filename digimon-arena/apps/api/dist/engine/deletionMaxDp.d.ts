import type { Seat } from "@aegis/shared";
/**
 * Continuous "DP-based deletion maximum" bonuses (subsystem: static-continuous-effects).
 * a deletion effect with a printed numeric DP cap ("delete a Digimon with N DP or less")
 * may target higher-DP Digimon while these modifiers are live.
 *
 *   - owner-wide (`EffectSourceCard.Owner == card.Owner`): keyed by seat, applies to any of
 *     that seat's DP-based deletions.
 *   - self (`...PermanentOfThisCard() == card.PermanentOfThisCard()`): keyed by the source
 *     permanentId, applies only to deletions resolved by that permanent.
 *
 * Rebuilt from scratch on every continuous recompute (all producers are `EffectTiming.None`
 * statics), so it is cleared at the start of {@link GameEngine.recomputeContinuousEffects}.
 */
export declare class DeletionMaxDpLedger {
    private readonly ownerWide;
    private readonly bySourcePermanent;
    snapshot(): {
        ownerWide: [Seat, number][];
        bySourcePermanent: [string, number][];
    };
    restore(snapshot: {
        ownerWide: [Seat, number][];
        bySourcePermanent: [string, number][];
    }): void;
    addOwnerWide(seat: Seat, delta: number): void;
    addSelf(sourcePermanentId: string, delta: number): void;
    /** The DP-cap bonus for a deletion resolved by `seat` from `sourcePermanentId` (when known). */
    bonusFor(seat: Seat, sourcePermanentId?: string): number;
    clear(): void;
}
//# sourceMappingURL=deletionMaxDp.d.ts.map
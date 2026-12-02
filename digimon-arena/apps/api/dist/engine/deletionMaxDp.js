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
export class DeletionMaxDpLedger {
    constructor() {
        this.ownerWide = new Map();
        this.bySourcePermanent = new Map();
    }
    snapshot() {
        return { ownerWide: [...this.ownerWide], bySourcePermanent: [...this.bySourcePermanent] };
    }
    restore(snapshot) {
        const owners = new Map();
        const sources = new Map();
        for (const [seat, delta] of snapshot.ownerWide) {
            if ((seat !== 0 && seat !== 1) || !Number.isFinite(delta) || owners.has(seat)) {
                throw new Error("Invalid deletion maximum owner snapshot");
            }
            owners.set(seat, delta);
        }
        for (const [id, delta] of snapshot.bySourcePermanent) {
            if (typeof id !== "string" || id.length === 0 || !Number.isFinite(delta) || sources.has(id)) {
                throw new Error("Invalid deletion maximum source snapshot");
            }
            sources.set(id, delta);
        }
        this.clear();
        for (const [seat, delta] of owners) {
            this.ownerWide.set(seat, delta);
        }
        for (const [id, delta] of sources) {
            this.bySourcePermanent.set(id, delta);
        }
    }
    addOwnerWide(seat, delta) {
        this.ownerWide.set(seat, (this.ownerWide.get(seat) ?? 0) + delta);
    }
    addSelf(sourcePermanentId, delta) {
        this.bySourcePermanent.set(sourcePermanentId, (this.bySourcePermanent.get(sourcePermanentId) ?? 0) + delta);
    }
    /** The DP-cap bonus for a deletion resolved by `seat` from `sourcePermanentId` (when known). */
    bonusFor(seat, sourcePermanentId) {
        const wide = this.ownerWide.get(seat) ?? 0;
        const self = sourcePermanentId !== undefined ? (this.bySourcePermanent.get(sourcePermanentId) ?? 0) : 0;
        return wide + self;
    }
    clear() {
        this.ownerWide.clear();
        this.bySourcePermanent.clear();
    }
}

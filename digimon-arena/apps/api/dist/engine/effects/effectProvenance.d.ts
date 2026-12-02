import type { EffectContext } from "./EffectContext.js";
/**
 * The card kinds an effect counts as while it resolves. A linked card's clause is an
 * effect of its host Digimon, even when the linked card is an Option (BT25-100/101,
 * KB Q6471/Q6476). An effect from a digivolution card takes only the kinds of the
 * permanent that has it, whatever the card's own category (CR 15-3-2). A top card's
 * effect keeps its printed kinds and also takes the permanent's effective kinds, so a
 * Tamer treated as a Digimon activates effects that are both Tamer and Digimon effects
 * (CR 15-12-1-6, KB Q5980, Q5999, Q6008, Q6104).
 */
export declare function effectProvenanceKinds(ctx: EffectContext, opts?: {
    isLinked?: boolean;
}): string[];
//# sourceMappingURL=effectProvenance.d.ts.map
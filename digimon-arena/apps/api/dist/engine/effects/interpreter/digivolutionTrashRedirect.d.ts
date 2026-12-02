import type { EffectContext, SeatScopedDecisionApi } from "../EffectContext.js";
export interface DigivolutionTrashHosts {
    hostPermanentIds: string[];
    /** Who picks the cards to trash: the replacement's activator after a redirect (KB Q2005). */
    chooser: SeatScopedDecisionApi;
}
/**
 * Offers a digivolution-card trash about to hit `hostPermanentIds` to the active redirect
 * replacements (BT10-084 Tactimon, KB Q2002-Q2008) before any card is chosen.
 */
export declare function redirectDigivolutionTrash(ctx: EffectContext, hostPermanentIds: string[]): Promise<DigivolutionTrashHosts>;
//# sourceMappingURL=digivolutionTrashRedirect.d.ts.map
import type { CardDefinition } from "./types.js";
/**
 * A DigiXros source-zone expander: a Tamer whose optional "by suspending this Tamer" ability lets a
 * DigiXros play ALSO draw materials from the trash and/or the cards under the player's Tamers.
 *
 * expander installs into the player's `UntilCalculateFixedCostEffect` ledger during a qualifying
 * DigiXros play (BT19-079 / BT19-087 / EX4-062). The expansion only applies when the card BEING
 * PLAYED satisfies the expander's trait gate (`appliesTo`); the granted per-zone maxima are the
 * `GetMaxUnderTamerCount` / `GetMaxTrashCount` return values.
 *
 * Modeled as a static registry (keyed by the expander's cardId) rather than re-firing the card's
 * cross-permanent timing the engine's BeforePayCost seam (own-card only) cannot reach. The DigiXros
 * play subsystem reads this registry directly when the player elects to suspend the expander.
 */
export interface DigiXrosZoneExpander {
    /** Whether this expander's expansion applies to the card currently being played (its trait gate). */
    appliesTo(playedDefinition: CardDefinition): boolean;
    /** Max materials that may be drawn from under the player's Tamers. */
    underTamerMax: number;
    /** Restrict this expansion to cards beneath one selected Tamer host. */
    underTamerHostScope?: "single" | "any";
    /** Max materials that may be drawn from the trash. */
    trashMax: number;
    /**
     * "When you would play 1 Digimon": the expander cannot be used when the effect plays 2 or
     * more cards at the same time, even if only one of them has DigiXros requirements.
     */
    requiresSinglePlay?: boolean;
    /** "[Your Turn]": the permission exists only during its controller's turn. */
    yourTurnOnly?: boolean;
}
/** Whether `seat`'s expander may be used now. The caller still checks suspension and `appliesTo`. */
export declare function digiXrosZoneExpanderActiveOnTurn(expander: DigiXrosZoneExpander, seat: number, turnSeat: number): boolean;
export declare const DIGIXROS_ZONE_EXPANDERS: Record<string, DigiXrosZoneExpander>;
/** The registered DigiXros zone-expander for a Tamer card id, or undefined when it is not one. */
export declare function digiXrosZoneExpanderFor(cardId: string): DigiXrosZoneExpander | undefined;
//# sourceMappingURL=zoneExpanders.d.ts.map
import type { PrimitivesContext } from "./context.js";
/**
 * The breeding-area verbs, built by breeding.ts and surfaced here so the whole
 * verb set comes from one place.
 */
export declare function createBreedingAreaVerbs(pc: PrimitivesContext): {
    hatch: (seat: import("@aegis/shared").Seat) => Promise<import("@aegis/shared").Permanent | undefined>;
    placeUnderFromEggDeck: (targetPermanentId: string, seat: import("@aegis/shared").Seat, opts?: {
        belowTop?: boolean;
    }) => Promise<import("@aegis/shared").CardInstance | undefined>;
    placeAsTopFromEggDeck: (targetPermanentId: string, seat: import("@aegis/shared").Seat) => Promise<import("@aegis/shared").CardInstance | undefined>;
};
//# sourceMappingURL=breedingArea.d.ts.map
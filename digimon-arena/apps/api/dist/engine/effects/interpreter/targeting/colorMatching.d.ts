import type { CardColor } from "@aegis/shared";
export interface ColorCandidate {
    id: string;
    colors: readonly CardColor[];
}
/** Keep every player choice that can still fulfill mandatory distinct-color selection. */
export declare function viableColorCandidates(colors: readonly CardColor[], candidates: readonly ColorCandidate[]): ColorCandidate[];
//# sourceMappingURL=colorMatching.d.ts.map
import "../index.js";
/**
 * Plays `rookieId`, whose [On Play] reveals the top 3 cards and adds "1 card with [X] in its
 * text and 1 [Tamer]". The deck holds that Tamer (which also has [X] in its text), a non-Tamer
 * [X]-text card, and a filler. `firstPick` steers the text-slot choice.
 */
export declare function revealTamerAndTextCard(rookieId: string, tamerId: string, textCardId: string, firstPick: "tamer" | "textCard"): Promise<{
    handIds: string[];
    deckIds: string[];
    textSlotCandidates: string[];
    textSlotMin: number;
    tamerInstanceId: string;
    textCardInstanceId: string;
}>;
//# sourceMappingURL=revealTamer.testSupport.d.ts.map
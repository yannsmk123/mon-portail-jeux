import "../EX2/EX2-009.js";
import "../EX2/EX2-056.js";
/**
 * KB Q3348: seat 1's EX2-056 Takato grants <Blitz> when Guilmon "would digivolve" into
 * Growlmon, even though seat 0's inherited `costIncreaseSourceId` then raises the cost past
 * seat 1's memory and the digivolution fails. Growlmon costs 2, and seat 1 can pay exactly 2.
 */
export declare function digivolveIntoGrowlmonPastCostIncrease(costIncreaseSourceId: string): Promise<{
    memoryAtBlitzGrant: number | undefined;
    finalTopCardId: string;
    growlmonStillInHand: boolean;
}>;
//# sourceMappingURL=takatoBlitz.testSupport.d.ts.map
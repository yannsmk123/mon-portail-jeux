import { type EngineSetup } from "../../engine/testkit/harness.js";
import "../index.js";
/**
 * Crimson Blaze's own "reduce the memory cost of this card in your hand" lowers its use
 * cost itself, one per opposing Digimon. Returns the memory change across the use.
 */
export declare function crimsonBlazeMemoryDelta(watcherCardId: string, opposingCount: number): Promise<number>;
/** Taomon uses a 2-cost yellow Option with only the cost to pay reduced by 2, so it pays 0. */
export declare function taomonReducedPaymentUse(watcherCardId: string): Promise<EngineSetup>;
/** Dan & Kanan use a 3-cost [TS] Option from the hand without paying its cost. */
export declare function tamerFreeOptionUse(watcherCardId: string): Promise<EngineSetup>;
//# sourceMappingURL=optionUse.testSupport.d.ts.map
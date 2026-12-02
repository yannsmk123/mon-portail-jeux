import "../index.js";
/**
 * Opens seat 0's main phase at 0 memory with [BT12-092 Marcus Damon], an [ST1-03 Agumon], and
 * `rookieCardId` (a [TS] Rookie whose [Start of Your Main Phase] needs 4 or less memory). Marcus's
 * simultaneous start-of-main effect resolves first and pays 1 memory, so the Rookie's condition is
 * read with the memory on the opponent's side.
 */
export declare function startMainAfterMarcusPaysIntoNegativeMemory(rookieCardId: string): Promise<{
    memoryAfterMarcus: number | undefined;
    memoryAfterRookie: number | undefined;
    digivolved: boolean;
}>;
//# sourceMappingURL=tsRookieMemory.testSupport.d.ts.map
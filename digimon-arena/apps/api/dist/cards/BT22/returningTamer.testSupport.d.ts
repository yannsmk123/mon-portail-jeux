import { type BoardSpec, type EngineSetup } from "../../engine/testkit/harness.js";
/**
 * Run seat 0's turn up to an open Main phase, so its [Start of Your Main Phase] effects have
 * resolved, hand the board to `inspect`, then end the turn. `accept` answers every "you may"
 * prompt of the turn.
 */
export declare function runTurnThroughMainStart(board: BoardSpec, accept: boolean, inspect: (s: EngineSetup) => void): Promise<void>;
export declare const cardIdsIn: (cards: Iterable<{
    cardId: string;
}>) => string[];
export declare const battleAreaCardIds: (s: EngineSetup) => string[];
//# sourceMappingURL=returningTamer.testSupport.d.ts.map
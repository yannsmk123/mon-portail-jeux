import { type BoardSpec, type EngineSetup } from "../../engine/testkit/harness.js";
export interface OfferedTrigger {
    key: string;
    cardId: string;
    description: string;
}
export declare function offeredTriggers(s: EngineSetup): OfferedTrigger[];
export declare function answerOrder(s: EngineSetup, key: string): Promise<void>;
/**
 * Q: this card's effects trigger simultaneously when it is played; in what order do they
 * activate? A: the player chooses the order.
 *
 * Plays `alias` from seat 0's hand, checks every one of `cardId`'s simultaneous triggers is
 * offered in one `orderTriggers` choice, picks the one offered LAST, and checks it resolves
 * before the others.
 */
export declare function expectPlayerOrdersSimultaneousTriggers(board: BoardSpec, alias: string, cardId: string, expectedCount: number): Promise<EngineSetup>;
/** Answer every further `orderTriggers` prompt with its first offered entry until `done` holds. */
export declare function answerRemainingOrdersUntil(s: EngineSetup, done: () => boolean): Promise<void>;
//# sourceMappingURL=simultaneousTriggers.testSupport.d.ts.map
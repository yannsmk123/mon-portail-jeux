import { type EngineSetup } from "../../engine/testkit/harness.js";
export declare function ex4CardBehaviorTests(cardId: string): void;
export declare function playEx4Card(cardId: string): Promise<EngineSetup>;
/**
 * Answer each mandatory reveal slot of a RevealAdd in turn: first prove the engine rejects an
 * empty pick (the slot has a revealed match, so adding nothing is illegal), then take the
 * first offered candidate. Returns the picked instance ids in slot order.
 */
export declare function answerRevealSlotsRejectingEmpty(s: EngineSetup, slotCount: number): Promise<string[]>;
//# sourceMappingURL=livePlayTestHelpers.d.ts.map
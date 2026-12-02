import { type EngineSetup } from "../../engine/testkit/harness.js";
/**
 * Play `alias` from hand and answer every card selection with the fewest cards it allows, so a
 * "must add as many as possible" clause shows up as a selection floor rather than an
 * auto-responder picking the maximum.
 */
export declare function playTakingMinimum(s: EngineSetup, alias: string): Promise<void>;
//# sourceMappingURL=minimumChoice.testSupport.d.ts.map
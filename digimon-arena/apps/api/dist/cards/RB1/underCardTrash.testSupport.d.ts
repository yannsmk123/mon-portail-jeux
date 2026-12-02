import { type EngineSetup, type PermanentSpec } from "../../engine/testkit/harness.js";
import "../index.js";
/**
 * Digivolves `evolvingId` (Thetismon or Amphimon) onto `baseId` with two blue hand cards, and
 * answers each choice by hand: blue payments take the first candidate, each target choice takes
 * the next of `targetAliases`, and each "card under it" choice takes the next of `underAliases`.
 * Returns the candidate lists offered by every target choice, in order.
 */
export declare function digivolveTrashingUnderCards(options: {
    baseId: string;
    evolvingId: string;
    opponent: PermanentSpec[];
    targetAliases: string[];
    underAliases: string[];
    blueCards?: number;
}): Promise<{
    s: EngineSetup;
    targetCandidates: string[][];
}>;
//# sourceMappingURL=underCardTrash.testSupport.d.ts.map
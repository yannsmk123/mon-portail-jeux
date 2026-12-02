import type { EngineSetup } from "../../engine/testkit/harness.js";
/** Vanilla cards by level: a Digi-Egg at 2, purple Digimon from 3 to 6. */
export declare const CARD_OF_LEVEL: {
    readonly 2: "BT1-001";
    readonly 3: "BT2-067";
    readonly 4: "BT3-083";
    readonly 5: "BT2-075";
    readonly 6: "BT3-089";
};
export interface SameLevelCase {
    stack: string;
    under: string[];
    sameLevel: boolean;
}
/**
 * The KB "2 or more same-level cards" examples for a level-`top` Digimon whose digivolution
 * cards are `under`: a digivolution card matching the top card, two digivolution cards
 * matching each other, and a stack with no repeated level.
 */
export declare function sameLevelCases(top: 4 | 5 | 6): SameLevelCase[];
/**
 * Seat 0 digivolves `cardAlias` from hand onto the permanent `baseAlias`. A board built from a
 * `SameLevelCase` seeds the base as the case's top `under` card with the rest beneath it.
 */
export declare function digivolveOnto(s: EngineSetup, baseAlias: string, cardAlias: string): import("@aegis/shared").IntentResult;
/** Board spec for a base permanent that leaves `under` as the stack once a card digivolves onto it. */
export declare function baseFor(under: string[], as?: string): {
    card: string;
    as: string;
    under: string[];
};
//# sourceMappingURL=sameLevel.testSupport.d.ts.map
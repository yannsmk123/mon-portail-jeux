import { type EngineSetup } from "../../engine/testkit/harness.js";
import "./index.js";
import "../BT1/BT1-062.js";
/** The four DigiXros partners EX6-023..026 name for each other, keyed by card id. */
export declare const JOURNEY_WEST: {
    readonly Gokuumon: "EX6-023";
    readonly Sagomon: "EX6-024";
    readonly Sanzomon: "EX6-025";
    readonly "Cho-Hakkaimon": "EX6-026";
};
/** Play `cardId` from hand declaring every other listed partner as DigiXros material at once. */
export declare function declareEveryPartnerAsMaterial(cardId: string): Promise<{
    s: EngineSetup;
    partnerIds: string[];
    playWith: (materialInstanceIds: string[]) => import("@aegis/shared").IntentResult;
}>;
export declare function expectOnlyOnePartnerPlaced(cardId: string): Promise<void>;
/**
 * A copy of `cardId` that entered by DigiXros (a partner already under it) attacks: only the
 * Security Attack clause resolves, never the "if DigiXrosing" tail.
 */
export declare function attackAfterDigiXrosEntry(cardId: string, deck: string[]): Promise<{
    s: EngineSetup;
    printedDp: number;
}>;
/** Its On Play and its inherited [When Attacking] can both give the controller's own Digimon ＜Security A. -1＞. */
export declare function expectOwnDigimonCanGainSecurityMinus(cardId: string): Promise<void>;
export type LeaveRoute = "trash" | "hand" | "deck";
/** Remove `cardId` (with a yellow Digimon source) by `route`; its [All Turns] returns the source first. */
export declare function leaveBattleAreaBy(cardId: string, route: LeaveRoute): Promise<void>;
/**
 * `cardId` sits in the battle area with a yellow Digimon source and is declared, together with
 * the other partners from hand, as Shakamon's DigiXros material. Being placed under Shakamon is
 * leaving the battle area, so its [All Turns] returns the source to hand — and that card stays
 * in hand instead of joining the already-declared materials.
 */
export declare function becomeShakamonMaterialFromField(cardId: string): Promise<void>;
//# sourceMappingURL=journeyWest.testSupport.d.ts.map
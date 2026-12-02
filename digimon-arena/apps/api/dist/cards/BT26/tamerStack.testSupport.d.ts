import { type BoardSpec, type EngineSetup } from "../../engine/testkit/harness.js";
export { identityVisibility, stackIds, trashBottomTamerCardWithFalcomon } from "../ST24/tamerStack.testSupport.js";
export interface StartOfMainPlacement {
    s: EngineSetup;
    placedId: string;
    priorIds: string[];
    /** Surrender and let the turn loop finish. */
    finish(): Promise<void>;
}
/**
 * Seat `tamerCardId` with two face-down cards already under it, hand seat 0 one `handCardId`,
 * and run the turn loop into seat 0's Main phase so the Tamer's [Start of Your Main Phase]
 * effect pays its cost of placing that hand card face down under the Tamer.
 */
export declare function placeAtStartOfMain(tamerCardId: string, handCardId: string, extra?: BoardSpec): Promise<StartOfMainPlacement>;
//# sourceMappingURL=tamerStack.testSupport.d.ts.map
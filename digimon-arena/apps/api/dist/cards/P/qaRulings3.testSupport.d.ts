import { type Seat } from "@aegis/shared";
import { type EngineSetup, type PermanentSpec } from "../../engine/testkit/harness.js";
/**
 * Seat 0 plays `cardId` from hand over a deck whose top cards are `deck`, declining every
 * optional prompt so only mandatory additions happen. Returns the setup once the [On Play]
 * reveal has resolved.
 */
export declare function playRevealing(cardId: string, deck: string[]): Promise<EngineSetup>;
export declare function handCardIds(s: EngineSetup): string[];
export declare function selectionFloors(s: EngineSetup): (number | undefined)[];
/**
 * Seat 1 holds BT16-101 Rapidmon (X Antibody) over a [Rapidmon], so every suspended Digimon
 * of seat 0 gets -4000 DP. Seat 0's breeding area holds a suspended 3000 DP Digimon beside
 * `watchers` in its battle area; moving it out of breeding puts it into play at 0 DP.
 */
export declare function suspendedBreedingUnderRapidmon(watchers: string[]): EngineSetup;
export declare function moveRaisedOutOfBreeding(s: EngineSetup): Promise<void>;
export interface TrashReturnVisibility {
    /** Per offered trash card: the seats whose projected state can read its identity. */
    readersAtSelection: Map<string, Seat[]>;
    /** The card ids named by the broadcast move to the deck bottom. */
    announcedCardIds: string[];
    returnedInstanceIds: string[];
}
/**
 * Answers seat 0's open trash-card selection with every offered card, after recording which
 * seats' state projections can read each offered card. Needs `autoSelectCards` off so the
 * selection stays open for inspection.
 */
export declare function returnOfferedTrashCardsWatchingViews(s: EngineSetup): Promise<TrashReturnVisibility>;
/**
 * Seat 1 holds EX13-035 KingEtemon beside a [Sukamon] and an [Etemon], so its [All Turns]
 * effect gives every Digimon of seat 0 -3000 DP and ＜Security A. -1＞. Seat 0's breeding area
 * holds a 3000 DP Digimon beside `watchers` in its battle area; moving it out of breeding puts
 * it into play at 0 DP.
 */
export declare function breedingUnderKingEtemon(watchers: PermanentSpec[], securityCount?: number): EngineSetup;
//# sourceMappingURL=qaRulings3.testSupport.d.ts.map
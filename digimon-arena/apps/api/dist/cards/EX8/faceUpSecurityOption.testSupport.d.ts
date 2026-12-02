import { type EngineSetup, type SeatSpec } from "../../engine/testkit/harness.js";
import "../EX5/EX5-027.js";
import "../EX7/EX7-015.js";
import "./index.js";
/** The EX8 trait Options whose [Main] places them face up as the bottom security card. */
export type FaceUpSecurityOption = "EX8-068" | "EX8-069" | "EX8-071";
/** A level 5 or lower Digimon with the trait each Option's [Security] effect plays from hand. */
export declare const traitDigimonFor: Record<FaceUpSecurityOption, string>;
/** Seat 0 plays `option` from hand during its turn; the Option ends in security. */
export declare function playOptionFromHand(option: FaceUpSecurityOption, seatZero?: SeatSpec): Promise<EngineSetup>;
/** Seat 1's `attacker` attacks seat 0 directly and the attack runs to completion. */
export declare function seatOneAttacksPlayer(s: EngineSetup): Promise<void>;
/** Seat 0 plays EX5-027 Liollmon, whose [On Play] finds no [Leomon] and shuffles the security stack. */
export declare function shuffleSecurityWithLiollmon(s: EngineSetup): Promise<void>;
//# sourceMappingURL=faceUpSecurityOption.testSupport.d.ts.map
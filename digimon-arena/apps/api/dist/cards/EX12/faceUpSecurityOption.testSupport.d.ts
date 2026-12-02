import { type EngineSetup, type SeatSpec } from "../../engine/testkit/harness.js";
/**
 * An EX12 Option whose [Main] effect adds the bottom security card to the hand and places
 * the Option face up as the new bottom security card.
 */
export interface FaceUpSecurityOption {
    cardId: string;
    /** A Digimon that meets the Option's ＜Use Req.＞ trait. */
    useRequirementCard: string;
    /** A card in the checking player's hand that the Option's [Security] effect plays. */
    securityPlayCard: string;
}
/** Use the Option from seat 0's hand and wait until it sits face up at the bottom of security. */
export declare function useFaceUpSecurityOption(option: FaceUpSecurityOption, security: SeatSpec["security"]): Promise<EngineSetup>;
/** Q: can the [Main] effect be used with 0 security cards? A: yes, it only places itself. */
export declare function expectUseWithEmptySecurity(option: FaceUpSecurityOption): Promise<void>;
/**
 * Q: what happens to a card placed face up in security? A: it stays revealed and is
 * otherwise a normal security card (it counts toward the stack and stays at its position).
 */
export declare function expectFaceUpSecurityStaysRevealed(option: FaceUpSecurityOption): Promise<void>;
/** Q: how is a face-up security card checked? A: left revealed, otherwise as a standard check. */
export declare function expectFaceUpSecurityCheckedLikeStandard(option: FaceUpSecurityOption): Promise<void>;
/** Q: does a face-up security card's [Security] effect trigger when checked? A: yes. */
export declare function expectFaceUpSecurityEffectTriggers(option: FaceUpSecurityOption): Promise<void>;
/** Q: what happens when security with face-up cards is shuffled? A: they turn face down and stay so. */
export declare function expectShuffleTurnsFaceUpSecurityDown(option: FaceUpSecurityOption): Promise<void>;
//# sourceMappingURL=faceUpSecurityOption.testSupport.d.ts.map
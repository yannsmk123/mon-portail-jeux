/**
 * Seat 0 holds `cardId` face up at the bottom of a two-card security stack, then plays
 * EX5-027, whose [On Play] searches the stack, adds nothing, and shuffles it.
 */
export declare function expectShuffleTurnsFaceUpSecurityFaceDown(cardId: string): Promise<void>;
/**
 * Seat 1 holds `cardId` face up under a face-down top card. The face-up card stays revealed
 * in the public projection while it sits in the stack, still counts as security, and is
 * reached by ordinary checks in stack order.
 */
export declare function expectFaceUpSecurityStaysRevealedAndCounts(cardId: string): Promise<void>;
/**
 * Seat 1's only security card is `cardId`, face up. Seat 0's weaker Digimon checks it: the
 * check reveals it as usual, the security Digimon battles and wins, then it is trashed.
 */
export declare function expectFaceUpSecurityChecksLikeAnyOther(cardId: string): Promise<void>;
//# sourceMappingURL=faceUpSecurity.testSupport.d.ts.map
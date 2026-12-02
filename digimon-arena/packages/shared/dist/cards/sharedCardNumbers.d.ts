/**
 * The card number a printing counts as for deck building. A reprint such as RB1-004
 * carries "[Rule] Card Number: Also treated as [P-009]. A deck may not have more than
 * 4 total copies of this and [P-009]." (KB Q4075, Q4078, Q4079), so both printings
 * share one copy budget. Cards without the rule count as themselves.
 */
export declare function sharedCardNumber(cardId: string): string;
/** Copies in the list that share `cardId`'s deck-building card number, itself included. */
export declare function sharedCardNumberCount(cardIds: readonly string[], cardId: string): number;
/** Distinct card ids in the list that share one deck-building card number, per number. */
export declare function sharedCardNumberGroups(cardIds: readonly string[]): Map<string, string[]>;
//# sourceMappingURL=sharedCardNumbers.d.ts.map
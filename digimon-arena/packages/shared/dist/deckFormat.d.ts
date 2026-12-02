export type HistoricalDeckSet = `${"BT" | "EX" | "ST" | "RB" | "AD"}${number}`;
export type DeckRuleMode = "standard" | "unlimited" | "pauper";
/** Pool and rules are independent. Plain set ids retain their original Standard meaning. */
export type DeckFormat = DeckRuleMode | HistoricalDeckSet | `${HistoricalDeckSet}:${"pauper" | "unlimited"}`;
export declare function historicalDeckFormats(asOf?: string): HistoricalDeckSet[];
export declare function isDeckFormat(value: unknown): value is DeckFormat;
export declare function deckFormatSettings(format: DeckFormat): {
    set: HistoricalDeckSet | "all";
    rules: DeckRuleMode;
};
export declare function createDeckFormat(set: HistoricalDeckSet | "all", rules: DeckRuleMode): DeckFormat;
export declare function formatIsUnlimited(format: DeckFormat): boolean;
/** Old decks and clients have no format field. */
export declare function deckFormat(value: unknown, unlimited?: boolean): DeckFormat;
export declare function formatBanlistDate(format: DeckFormat): string;
export declare function formatCopyLimit(cardId: string, format: DeckFormat): number;
/** Rarity comes from the base card definition; cosmetic artwork cannot change legality. */
export declare function formatCardViolation(cardId: string, format: DeckFormat): string | undefined;
export declare function formatRestrictionLabel(cardId: string, format: DeckFormat): string | undefined;
export declare function formatPairViolations(cardIds: readonly string[], format: DeckFormat): [string, string][];
//# sourceMappingURL=deckFormat.d.ts.map
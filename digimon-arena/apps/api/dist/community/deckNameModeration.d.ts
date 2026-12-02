export type DeckNameReview = {
    allowed: true;
    name: string;
} | {
    allowed: false;
};
/** The public form of a deck name, or a refusal when it is empty or contains a blocked word. */
export declare function reviewDeckName(raw: string): DeckNameReview;
//# sourceMappingURL=deckNameModeration.d.ts.map
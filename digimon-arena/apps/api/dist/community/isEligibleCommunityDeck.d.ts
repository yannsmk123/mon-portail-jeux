import type { DeckFormat } from "@aegis/shared/deckFormat";
type Params = {
    deck: {
        mainDeck: readonly string[];
        eggDeck: readonly string[];
    };
    format: DeckFormat | undefined;
    betaAllowed: boolean;
};
export declare function isEligibleCommunityDeck({ deck, format, betaAllowed }: Params): boolean;
export {};
//# sourceMappingURL=isEligibleCommunityDeck.d.ts.map
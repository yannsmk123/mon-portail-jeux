/** Record that digivolving into `cardId` from hand reduces the cost by `amount` per ＜Digisorption -amount＞. */
export declare function registerDigisorption(cardId: string, amount: number): void;
/** The ＜Digisorption＞ cost reduction for a card, or undefined when the card has no ＜Digisorption＞. */
export declare function digisorptionAmountFor(cardId: string): number | undefined;
/** Record that `cardId`, while on its controller's battle area, may redirect a ＜Digisorption＞ suspend to the opponent. */
export declare function registerDigisorptionRedirector(cardId: string): void;
/** Whether `cardId` grants the "suspend opponent's Digimon for ＜Digisorption＞ instead" redirect. */
export declare function isDigisorptionRedirector(cardId: string): boolean;
//# sourceMappingURL=digisorptionDigivolve.d.ts.map
import { type DecklistValidation } from "../../engine/deckValidation.js";
/** A 50-card main deck holding `cards` plus four-copy filler of unrelated commons. */
export declare function validateMainDeckWith(cards: string[]): DecklistValidation;
export declare function copies(cardId: string, count: number): string[];
interface MemoryBoostRulings {
    cardId: string;
    name: string;
    sameColorOption: string;
    colorRequirementQno: string;
    delayQno: string;
}
/**
 * The two Memory Boost! color rulings: a Memory Boost! in the battle area is not a
 * colored Digimon or Tamer, so it can't pay for a same-color Option's color requirement,
 * but its own <Delay> needs no color at all.
 */
export declare function memoryBoostColorRulings(rulings: MemoryBoostRulings): void;
export {};
//# sourceMappingURL=qaRulings1.testSupport.d.ts.map
/**
 * Side registry for the "digivolve this card from your hand onto one of your
 * <color> Tamers as if the Tamer is a level N Digimon" mechanic.
 *
 * Current typed IR uses a `Static` `Digivolve` action with a Tamer `target.filter`; legacy
 * records may use `TamerOntoDigivolve` with `onto`. The interpreter records their level,
 * printed Tamer colors, and any fixed cost here so the imperative digivolution validation
 * API consumes the same executable information; then
 * {@link cardData.matchingAlternateDigivolutionRequirement} derives the correctly-gated
 * requirement (Tamer base + allowed Tamer color + shared color + the printed fixed cost or
 * level-N evolution cost).
 */
import { type DigivolutionRequirement } from "@aegis/shared";
type TamerBaseColor = NonNullable<DigivolutionRequirement["baseColors"]>[number];
/** Record that `cardId` may digivolve from hand onto a Tamer treated as a level-`asLevel` base. */
export declare function registerTamerOntoDigivolve(cardId: string, asLevel: number, baseColors?: readonly TamerBaseColor[], costOverride?: number): void;
/** The "as if level N" level for a Tamer-onto card, or undefined when the card has no such path. */
export declare function tamerOntoDigivolveLevel(cardId: string): number | undefined;
/** The printed Tamer colors allowed by a Tamer-onto card, or undefined when unrestricted. */
export declare function tamerOntoDigivolveColors(cardId: string): readonly TamerBaseColor[] | undefined;
/** Fixed printed cost for the Tamer-onto path, when it differs from the level-N evo cost. */
export declare function tamerOntoDigivolveCostOverride(cardId: string): number | undefined;
/**
 * The level N of a printed "digivolve onto a Tamer as if the Tamer is a level N Digimon" route,
 * or undefined when `cardId` prints none. Such a route treats the Tamer as a Digimon that
 * digivolves (KB Q1157): Digimon digivolve watchers trigger and Digimon can't-digivolve locks
 * block it. A plain "[Digivolve] [Tamer name]" requirement digivolves the Tamer as a Tamer.
 */
export declare function tamerAsDigimonLevel(cardId: string): number | undefined;
export {};
//# sourceMappingURL=tamerOntoDigivolve.d.ts.map
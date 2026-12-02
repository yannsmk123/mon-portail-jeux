import { type CardDefinition } from "../cards/types.js";
import type { DigiXrosMaterial } from "./ir/requirements/xrosLink.js";
/**
 * Printed "this card is also treated as [X] for a DigiXros" names (BT19-038, KB Q3068). They hold
 * in every zone, so a hand or trash material carries them without any live-board grant.
 */
export declare function printedDigiXrosOnlyNames(cardId: string): string[];
export type DigiXrosNameOrTraitRef = NonNullable<DigiXrosMaterial["nameOrTrait"]>[number];
/**
 * Name/trait matching stays with each caller: the server resolves rule-granted traits and
 * catalog aliases through the live engine, the client through its definition-only matcher.
 */
export interface DigiXrosSlotMatchers {
    hasTrait(definition: CardDefinition, trait: string): boolean;
    matchNameOrTrait(definition: CardDefinition, ref: DigiXrosNameOrTraitRef): boolean;
}
/**
 * Whether a material's definition satisfies a single recipe slot (name AND trait AND color AND
 * level gates, all ANDed).
 *
 * `digiXrosNames` carries additional name aliases granted to this material specifically for
 * DigiXros matching (the "also treated as [X] for a DigiXros" grant, KB Q3068/Q3105/Q3119).
 */
export declare function digiXrosSlotMatches(definition: CardDefinition, slot: DigiXrosMaterial, matchers: DigiXrosSlotMatchers, digiXrosNames?: readonly string[]): boolean;
//# sourceMappingURL=digiXrosSlotMatch.d.ts.map
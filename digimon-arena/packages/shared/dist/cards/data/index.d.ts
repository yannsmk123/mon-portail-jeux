import type { CardDefinition } from "../types.js";
/**
 * Committed card data from the maintained card-data snapshot.
 * The committed `cards.json` is the source of truth so the runtime has no network
 * dependency (ARCHITECTURE.md section 7 "Card data flow").
 *
 * The JSON is authored in the CardDefinition shape; its color/kind/rarity strings
 * match the string-valued CardColor/CardKind enums, so the array is a CardDefinition[].
 */
export declare const cardList: readonly CardDefinition[];
/** Card data keyed by card id (the lookup the registry reads). */
export declare const cardData: Readonly<Record<string, CardDefinition>>;
//# sourceMappingURL=index.d.ts.map
import type { CardDefinition } from "./types.js";
import { tokenDefinitions, resolveTokenCardId, isTokenDefinition } from "./tokens.js";
export { resolveTokenCardId, isTokenDefinition, tokenDefinitions };
/**
 * Test seam: definitions consulted after the generated table and tokens, so tests can add
 * synthetic cards without mocking this module. Never set outside tests.
 */
export declare function setExtraCardDefinitions(definitions: ReadonlyMap<string, CardDefinition>): void;
/** Every card definition as an array (sorted by cardId in the generated data). */
export declare function allCards(): readonly CardDefinition[];
/**
 * CardDefinition lookup by card id. Both client (display) and server (rules) read
 * from the same generated table so they cannot disagree about static card facts.
 */
export declare function getCardDefinition(cardId: string): CardDefinition | undefined;
/** Like getCardDefinition but throws when the id is unknown. */
export declare function requireCardDefinition(cardId: string): CardDefinition;
/** True when a definition exists for the id. */
export declare function hasCardDefinition(cardId: string): boolean;
/** All known card ids. */
export declare function allCardIds(): string[];
//# sourceMappingURL=registry.d.ts.map
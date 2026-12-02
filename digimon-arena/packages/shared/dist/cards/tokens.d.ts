import type { CardDefinition } from "./types.js";
/** Every synthetic token definition is keyed under this prefix. */
export declare const TOKEN_ID_PREFIX = "TOKEN-";
/** Synthetic token definitions (not in the printed card corpus). */
export declare const tokenDefinitions: readonly CardDefinition[];
/** Map PlayToken IR name tokens to synthetic card ids. */
export declare function resolveTokenCardId(tokenName: string): string | undefined;
export declare function isTokenDefinition(def: CardDefinition): boolean;
//# sourceMappingURL=tokens.d.ts.map
import type { CardDefinition } from "./types.js";
/**
 * The names a card answers to for an EXACT name gate (`match: "nameExact"` / `namesExact`):
 * its printed `nameEn` plus the aliases the printed text grants as a full identity. A
 * "treated as having [X] in its name" alias is deliberately excluded — see
 * {@link effectiveSubstringOnlyNames}.
 */
export declare function effectiveExactNames(def: CardDefinition): string[];
/**
 * The aliases a card carries only INSIDE its name. They satisfy a substring gate
 * ("with [X] in its name") and must never satisfy an exact-name gate.
 */
export declare function effectiveSubstringOnlyNames(def: CardDefinition): string[];
/**
 * Every name a card answers to for a name gate: its printed `nameEn` plus any alias from the
 * table above or from its own "also treated as [X]" text. Server legality and client
 * highlighting both read this so they cannot disagree about which bases a name gate accepts.
 */
export declare function effectiveStaticNames(def: CardDefinition): string[];
/** Match an English name token while respecting standardized name references. */
export declare function nameIncludesToken(name: string, token: string): boolean;
//# sourceMappingURL=effectiveNames.d.ts.map
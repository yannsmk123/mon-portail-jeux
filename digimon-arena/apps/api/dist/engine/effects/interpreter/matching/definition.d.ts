import { CardColor, CardKind } from "@aegis/shared";
import type { CardDefinition, Filter } from "@aegis/shared";
/** Whether a card answers an exact-name slot, counting its "also treated as" names (Q1745). */
export declare function hasExactName(def: CardDefinition, name: string): boolean;
export interface DefinitionFacts {
    /** The card id; present on every real `CardDefinition`, used for registry lookups (DigiXros). */
    cardId?: string;
    kinds: CardKind[];
    colors: CardColor[];
    level?: number;
    /** Additional levels a card is treated as having in a temporary zone context. */
    treatedAsLevels?: number[];
    /** Additional names a card is treated as having in a temporary zone context. */
    nameAliases?: string[];
    nameEn: string;
    types?: string[];
    forms?: string[];
    attributes?: string[];
    effectText?: string;
    inheritedEffectText?: string;
    playCost: number;
    /** Printed DP (0 for non-Digimon cards). Used by the dp filter in definitionMatches for loose cards. */
    dp?: number;
    /** source `LinkRequirement` header ("[Link] [Appmon] trait: Cost N"); present iff the card can be linked. */
    linkRequirement?: string;
    /** Synthetic token card (not in deck; spawned by effects). Mirrors `CardDefinition.isToken`. */
    isToken?: boolean;
}
/**
 * Best-effort structured-{@link Filter} extraction from a `GrantStatic grant:
 * { copyEffectsFromDigivolution: { filter: "<raw printed clause>" } }` string (BT16-062,
 * BT22-078, EX10-059) — the compiler captured the printed clause instead of a structured
 * filter. Recognizes the three shapes those three cards actually use: "[X] in ... names"
 * (name match), "[X] trait" (trait match), and "level N". Returns undefined when the text
 * doesn't match a known shape, so the caller can fail loudly instead of silently granting
 * nothing or granting too broadly.
 */
export declare function parseCopyEffectsFilterText(raw: string): Filter | undefined;
/**
 * Definition-level half of a Filter (kind/color/level/cost/name-trait/keyword).
 * Exported so card A3 tests can prove the load-bearing definition-predicate seam directly
 * (e.g. `hasLevel` excludes Lv.- cards from a level-budget delete).
 */
export declare function definitionMatches(filter: Filter, def: DefinitionFacts): boolean;
/** Prefer compiled declarations; prose mentions and granted keywords are not card information. */
export declare function definitionHasKeyword(def: DefinitionFacts, keyword: string | {
    keyword?: string;
}): boolean;
/** Does a card's printed text declare a keyword ability (e.g. ＜Save＞, ＜Blocker＞)? */
export declare function textHasKeyword(def: {
    effectText?: string;
    inheritedEffectText?: string;
}, keyword: string | {
    keyword?: string;
}): boolean;
export declare function matchNameOrTrait(def: {
    cardId?: string;
    nameEn: string;
    types?: string[];
    forms?: string[];
    attributes?: string[];
    effectText?: string;
    inheritedEffectText?: string;
    securityEffectText?: string;
    linkEffect?: string;
    linkRequirement?: string;
    dualEffect?: string;
    optionEffect?: string;
    nameAliases?: string[];
}, ref: {
    tokens: string[];
    match: "name" | "nameExact" | "trait" | "traitContains" | "text" | "any";
    negate?: boolean;
}): boolean;
//# sourceMappingURL=definition.d.ts.map
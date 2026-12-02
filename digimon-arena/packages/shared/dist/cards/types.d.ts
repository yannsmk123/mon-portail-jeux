import { CardColor, CardKind } from "../schema/enums.js";
export interface CardArt {
    artId: string;
    imageId: string;
    label?: string;
}
/**
 * A color + level requirement to digivolve. Each entry records the memory paid to
 * digivolve onto a base Digimon of `Color` at most `Level`. A card lists one
 * entry per acceptable base color.
 *
 * The memory paid is stored in `memoryCost`.
 */
export interface EvoCost {
    color: CardColor;
    level: number;
    memoryCost: number;
}
/**
 * Static, read-only card facts from the committed card-data snapshot in
 * `cards/data/cards.json`. Per-copy runtime data lives on the CardInstance
 * schema, not here. Keyed by `cardId` in the registry.
 *
 * Field names follow the terminology used by the runtime and protocol.
 */
export interface CardDefinition {
    cardId: string;
    set: string;
    nameEn: string;
    nameJp?: string;
    kinds: CardKind[];
    colors: CardColor[];
    level?: number;
    playCost: number;
    dp: number;
    evoCosts: EvoCost[];
    forms?: string[];
    attributes?: string[];
    types?: string[];
    effectText?: string;
    inheritedEffectText?: string;
    securityEffectText?: string;
    rarity?: string;
    maxCountInDeck: number;
    imageId?: string;
    isAce?: boolean;
    overflowMemory?: number;
    linkDp?: number;
    linkEffect?: string;
    linkRequirement?: string;
    dualEffect?: string;
    optionEffect?: string;
    optionColorRequirements?: CardColor[];
    isDualCard?: boolean;
    /** Synthetic token card (not in deck; spawned by effects). */
    isToken?: boolean;
}
/** Convenience predicates derived from `kinds`. */
export declare const isDigimon: (def: CardDefinition) => boolean;
export declare const isTamer: (def: CardDefinition) => boolean;
export declare const isOption: (def: CardDefinition) => boolean;
export declare const isDigiEgg: (def: CardDefinition) => boolean;
//# sourceMappingURL=types.d.ts.map
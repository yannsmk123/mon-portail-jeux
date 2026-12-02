import { CardColor, type CardDefinition, type CardInstance, type DigivolutionRequirement, type EvoCost, type Permanent, type ZoneRef } from "@aegis/shared";
import type { GameAccess } from "../effects/EffectContext.js";
/**
 * Engine-side card-data-model access layer.
 *
 * The static card definitions, enums, and the generated reference table live in
 * @aegis/shared (the contract layer both client and server share). This module is
 * the server engine's read-only window onto that table: pure functions, keyed by
 * card id, that the rules engine and every implemented card effect query for static
 * card facts. It owns no game state and mutates nothing.
 *
 * It exists so the engine never reaches into the raw registry ad hoc: lookups that
 * must succeed (a card already in the match) use the throwing variant; derived
 * facts (colors, level, DP, kind, evo costs) have one definition here instead of
 * being recomputed per effect. Source of the data shape: documented behavior /
 * the committed card-data snapshot.
 */
/** CardDefinition for `cardId`, or undefined when unknown. */
export declare function lookupDefinition(cardId: string): CardDefinition | undefined;
/**
 * Cost adjustments printed on the card being digivolved INTO that inspect the live base stack.
 * These cannot be installed as battle-area static effects: the source card is still in hand
 * when affordability is calculated. Keep the rule server-authoritative at the digivolve seam.
 */
export declare function intrinsicDigivolutionCostReduction(evolving: CardDefinition | undefined, base: Permanent): number;
/**
 * CardDefinition for `cardId`; throws when unknown. Use this everywhere a card is
 * already part of the match (a CardInstance carries a valid cardId by
 * construction), so a missing definition surfaces as a loud bug, not undefined.
 */
export declare function definitionOf(cardIdOrInstance: string | Pick<CardInstance, "cardId">): CardDefinition;
/** True when a definition exists for the id. */
export declare function isKnownCard(cardId: string): boolean;
/** Every known card id (sorted, from the generated table). */
export declare function knownCardIds(): string[];
/** Every card definition (sorted by cardId in the generated data). */
export declare function allDefinitions(): readonly CardDefinition[];
/** Colors printed on the card (source cardColors). */
export declare function colorsOf(def: CardDefinition | string): readonly CardColor[];
/** source cardSource.HasCardColor(color). */
export declare function hasColor(def: CardDefinition | string, color: CardColor): boolean;
/**
 * Card level, or undefined for cards that
 * have no level (Tamers, Options, or a level of 0).
 */
export declare function levelOf(def: CardDefinition | string): number | undefined;
/** Printed Digimon Power (0 for non-Digimon). */
export declare function dpOf(def: CardDefinition | string): number;
/**
 * Memory cost to play (source PlayCost). -1 means the card has no play cost
 * (e.g. a DigiEgg).
 */
export declare function playCostOf(def: CardDefinition | string): number;
/** True when the card has a payable play cost (PlayCost >= 0 and not an Option). */
export declare function hasPlayCost(def: CardDefinition | string): boolean;
/** The digivolution requirements printed on the card (source EvoCosts). */
export declare function evoCostsOf(def: CardDefinition | string): readonly EvoCost[];
export declare function isDigimon(def: CardDefinition | string): boolean;
export declare function isTamer(def: CardDefinition | string): boolean;
export declare function isOption(def: CardDefinition | string): boolean;
/**
 * An Option card in the battle area. A DUAL card on the field is a Digimon, unless a "place this
 * card in the battle area" effect put it there as an Option (CR 4-6-3; KB Q6436).
 */
export declare function isOptionPermanent(permanent: Permanent): boolean;
export declare function isDigiEgg(def: CardDefinition | string): boolean;
/** A card is a field permanent if it is a Digimon, Tamer, or DigiEgg (source IsPermanent). */
export declare function isPermanentKind(def: CardDefinition | string): boolean;
/** ACE card (source IsACE: OverflowMemory >= 1). */
export declare function isAce(def: CardDefinition | string): boolean;
/** Dual-kind card (source IsDualCard: more than one CardKind). */
export declare function isDualKind(def: CardDefinition | string): boolean;
/**
 * The EvoCost entry (if any) by which `evolving` may digivolve on top of a base
 * card `base`, per the requirement: the base must include the required color and
 * be EXACTLY the required level (documented behavior `Permanent.Level == EvoCost.Level`,
 * documented behavior). Returns the matching entry so a caller can read its
 * `memoryCost`; returns undefined when no entry is satisfied.
 *
 * This is the pure static-data half of the digivolve legality check (the full
 * check, owned by the `digivolve` subsystem, also reads live memory and the
 * permanent's runtime state). Mirrors the color+level test in
 * the card-data loader.GetEvoCosts / the digivolve flow.
 */
export declare function matchingEvoCost(evolving: CardDefinition | string, base: CardDefinition | string, effectiveBaseColors?: readonly CardColor[]): EvoCost | undefined;
/**
 * Match a printed EvoCost by color while waiving only its source-level gate.
 * Used by effects that explicitly say "ignoring level"; color remains mandatory.
 */
export declare function matchingEvoCostIgnoringLevel(evolving: CardDefinition | string, base: CardDefinition | string, effectiveBaseColors?: readonly CardColor[]): EvoCost | undefined;
/**
 * Like {@link matchingEvoCost} but IGNORING the printed color of the base — only the
 * EXACT level test is applied. Used by the digivolve color-legality waiver
 * (WaiveColorRequirement, CONTEXT.md LOCKED Q3): when the evolving card's color
 * requirement is waived, an EvoCost entry is satisfied on level alone. The waiver
 * drops ONLY the COLOR test; the level test stays exact (`baseLevel === cost.level`,
 * never relaxes the level gate. The cheapest level-satisfying entry is returned so the
 * waived path never pays more memory than a color-satisfying play would.
 */
export declare function matchingEvoCostIgnoringColor(evolving: CardDefinition | string, base: CardDefinition | string): EvoCost | undefined;
/** True when `evolving` can be placed on `base` by some printed EvoCost. */
export declare function canDigivolveOnto(evolving: CardDefinition | string, base: CardDefinition | string): boolean;
/**
 * Like {@link canDigivolveOnto} but ALSO considers alternate digivolution
 * requirements (trait/name/text-gated paths like "[Digivolve] Lv.2 w/[Appmon]
 * trait: Cost 0"). Used by the digivolve action validator where alternate
 * paths are a legitimate substitute for the printed EvoCost, but NOT by
 * general-purpose callers (e.g. card-module ad-hoc legality checks) where
 * the alternate requirement might over-match.
 */
export declare function canDigivolveOntoWithAlternates(evolving: CardDefinition | string, base: CardDefinition | string): boolean;
/** Static printed traits, including traits added by a [Rule] line in every zone. */
export declare function staticTraitsOf(def: CardDefinition | string): string[];
/**
 * True when `def` has `trait` anywhere in its forms, attributes, types, or rule-granted traits.
 * (the Digimon TCG "trait" = forms ∪ attributes ∪ types).
 */
export declare function cardHasTrait(def: CardDefinition | string, trait: string): boolean;
/** Match a live permanent against its printed and continuously granted traits. */
export declare function permanentHasTrait(game: GameAccess, permanent: Permanent, trait: string): boolean;
/**
 * Options for {@link matchingAlternateDigivolutionRequirement}.
 * @param isBlastDigivolve - when true, entries with `incompatibleWithBlastDigivolve: true`
 *   are excluded (KB Q3056: BT18-102's 10-[Hybrid] stack-count path cannot be used as
 *   the base for a Blast Digivolve).
 */
export interface AlternateDigivolveOptions {
    /** Full name identities granted to the live base, separate from substring-only aliases. */
    grantedBaseExactNames?: readonly string[];
    isBlastDigivolve?: boolean;
    /** Waive only level/levelMin/levelMax; preserve every color, trait, name, and live gate. */
    ignoreLevel?: boolean;
    /** Match only this stable index in `digivolutionRequirementsFor`; invalid/nonmatching indexes fail. */
    requirementIndex?: number;
    /** Actual loose-card source zone when an effect digivolves from a named zone. */
    sourceZone?: ZoneRef;
}
export declare function matchingAlternateDigivolutionRequirement(evolving: CardDefinition | string, base: CardDefinition | string, options?: AlternateDigivolveOptions): DigivolutionRequirement | undefined;
/**
 * How the alternate `requirement` that digivolves `evolvingId` onto a Tamer treats that Tamer.
 * `asDigimon` means the route prints "as if the Tamer is a level N Digimon" (KB Q1157), so the
 * Tamer digivolves as a Digimon. `asDigimonOrTamer` is a named Tamer requirement ([Takuya
 * Kanbara]: Cost 2) on a card that also prints the generic "as if" route: the player may treat
 * the Tamer as a Digimon, and must digivolve it as a Tamer while a Digimon can't digivolve
 * (KB Q2724, Q2733). Any other route digivolves the Tamer as a Tamer (KB Q2957).
 */
export declare function tamerBaseTreatment(evolvingId: string, requirement: DigivolutionRequirement): {
    kind: "asTamer";
} | {
    kind: "asDigimon" | "asDigimonOrTamer";
    level: number;
};
//# sourceMappingURL=cardData.d.ts.map
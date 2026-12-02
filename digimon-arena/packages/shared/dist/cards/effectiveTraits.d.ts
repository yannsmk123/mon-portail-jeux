import type { CardDefinition } from "./types.js";
/**
 * Comparison key for a trait token. The catalog spells some traits differently from their
 * printed text: "BlueFlare" for [Blue Flare], "X-Antibody" for [X Antibody], "NSp" for [NSP].
 * A trait is a whole-token identity, and no two distinct traits differ only by case, spaces or
 * hyphens, so folding those cannot merge separate traits.
 */
export declare function traitKey(trait: string): string;
/** True when two trait tokens name the same trait (see {@link traitKey}). */
export declare function sameTrait(a: string, b: string): boolean;
/**
 * The traits a card has in every zone: printed forms, attributes, and types plus the traits its
 * Rule text adds. Hand, trash, deck, and material matchers must read this rather than the three
 * printed arrays, or a Rule trait such as EX13-025 Candlemon's [Witchelny] goes unseen.
 */
export declare function effectiveStaticTraits(def: Pick<CardDefinition, "forms" | "attributes" | "types" | "effectText">): string[];
/**
 * The card's printed type traits plus its Rule traits, without forms or attributes. Substring
 * trait filters ("a trait containing [Dragon]") read only these.
 */
export declare function effectiveTypeTraits(def: Pick<CardDefinition, "types" | "effectText">): string[];
//# sourceMappingURL=effectiveTraits.d.ts.map
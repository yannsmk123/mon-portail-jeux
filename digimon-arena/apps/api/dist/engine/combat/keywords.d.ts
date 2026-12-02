import type { CardDefinition, Permanent } from "@aegis/shared";
/** Keywords printed as abilities, excluding prose that grants them conditionally. */
export declare function printedKeywordsOf(effectText: string | undefined): readonly string[];
/** The granted-keyword reader the resolver needs (the continuous ledger keyword store). */
export interface KeywordGrantReader {
    grantedKeywords(permanentId: string): {
        keyword: string;
        amount?: number;
    }[];
}
/**
 * The resolved active keyword names on a permanent: the keywords printed on its top
 * card unioned with every active continuous grant. Mirrors how combat legality reads
 * keywords (printed text OR ledger grant; combat/legality.ts hasVortex/hasBlocker),
 * surfaced as a flat list for the client.
 */
export declare function resolveKeywords(permanent: Permanent, reader: KeywordGrantReader): string[];
/**
 * Parse a Decoy holder's own specifier into its `/`-separated alternatives (Comprehensive
 * Rules §16-18-1's "shown on cards using text such as ＜Decoy (Black)＞"). Each alternative is
 * either a bracketed trait (`[Bagra Army]`, `[Xros Heart] trait`), a bare color (`Black`,
 * `Red/Black`), or a bare trait name without brackets (`Deva/Four Sovereigns`). Undefined when
 * `holderCardId`'s printed text carries no ＜Decoy＞ marker at all.
 */
export declare function decoySpecOf(holderCardId: string): string[] | undefined;
/** Parse a Decoy specifier from the exact main/inherited clause that granted it. */
export declare function decoySpecFromText(text: string | undefined): string[] | undefined;
/**
 * Whether `targetDef` (the endangered Digimon's card) is one of the specified Digimon a
 * ＜Decoy＞ holder (`holderCardId`) protects — matched by trait (bracketed or bare) or by
 * color, per whichever the holder's own printed specifier uses.
 */
export declare function decoyMatches(holderCardId: string, targetDef: CardDefinition): boolean;
/** Whether explicit Decoy parameter alternatives accept the endangered Digimon. */
export declare function decoySpecMatches(alternatives: readonly string[], targetDef: CardDefinition): boolean;
/** How many of this Digimon's own digivolution cards a ＜Fragment＞ trash-cost requires. */
export declare function fragmentCountOf(holderCardId: string, grants?: readonly {
    keyword: string;
    amount?: number;
}[]): number | undefined;
/** How many DigiXros-requirement cards a ＜Material Save＞ holder may place under a Tamer. */
export declare function materialSaveCountOf(holderCardId: string): number | undefined;
/**
 * The card names bracketed in a Digimon's own printed DigiXros requirement line. Two
 * printed forms exist: a bracketed marker ("[DigiXros -2] [SkullKnightmon] x
 * [DeadlyAxemon]") and a colon-suffixed marker ("DigiXros -2: [Shoutmon] + [Ballistamon]
 * + [Dorulumon] + [Starmons]", e.g. BT10-009) — both -> ["Shoutmon", "Ballistamon", ...].
 * These are the "cards specified in the top card's DigiXros requirements" that
 * ＜Material Save＞ (§16-21-1) draws its eligible set from. Undefined when the card
 * prints no DigiXros requirement at all.
 */
export declare function digiXrosRequirementNamesOf(cardId: string): string[] | undefined;
/**
 * Whether `stackCardId` is one of `hostCardId`'s own specified DigiXros-requirement cards —
 * the eligibility test ＜Material Save＞ applies to the digivolution cards under its holder.
 */
export declare function digiXrosMatches(hostCardId: string, stackCardId: string): boolean;
/**
 * One clause of a printed ＜Partition (...)＞ specifier (Comprehensive Rules §16-29-1),
 * e.g. "blue Lv.4" or "[WarGreymon]". Cards print either a color+level pair (the color
 * itself may carry "/"-separated alternatives, e.g. "Yellow/Black Lv.6") or a bracketed
 * card name.
 */
export type PartitionClause = {
    kind: "colorLevel";
    colors: string[];
    level: number;
} | {
    kind: "name";
    name: string;
};
/**
 * Parse a ＜Partition＞ holder's own specifier into its "&"/"+"-separated clauses
 * (Comprehensive Rules §16-29-1: "shown on cards using text such as
 * ＜Partition (blue Lv.4 & green Lv.4)＞"). Undefined when the card prints no
 * ＜Partition＞ marker, or when a clause can't be parsed.
 */
export declare function partitionSpecOf(holderCardId: string): PartitionClause[] | undefined;
/** Whether `cardId` satisfies one clause of a ＜Partition＞ holder's specifier. */
export declare function partitionClauseMatches(clause: PartitionClause, cardId: string): boolean;
//# sourceMappingURL=keywords.d.ts.map
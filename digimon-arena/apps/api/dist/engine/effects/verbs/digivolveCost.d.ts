import type { CardDefinition } from "@aegis/shared";
/**
 * What a digivolution costs: the printed requirement match, and the DNA/App
 * variants that take several materials.
 */
export declare function matchingDigivolveCost(evolving: CardDefinition, base: CardDefinition): number | undefined;
/**
 * The DNA-digivolve memory cost for `evolving` given a candidate `materials` set: the printed
 * DNA-digivolve requirement, or undefined when the card prints none or none of them matches.
 *
 * This fails closed on purpose. It used to fall back to the best printed single-base digivolve
 * cost for cards carrying no structured DNA requirement, which made any card an `into` filter
 * admitted a legal DNA result as soon as one material happened to satisfy its ordinary evo cost
 * (EX12-003 offering EX12-059 Machinedramon). That fallback existed only because the pre-EX9
 * card imports dropped the printed DNA header; `dnaDigivolutionCoverage.test.ts` now holds all 72
 * DNA destinations to a structured requirement, so a missing recipe means the card genuinely has
 * none. See docs/engine/dna-digivolve-into-filter.md.
 */
export declare function dnaDigivolveCostFor(evolving: CardDefinition, materials: CardDefinition[]): number | undefined;
export declare function matchingDnaDigivolveCost(evolving: CardDefinition, materials: CardDefinition[]): number | undefined;
/** Material indices in printed left-to-right (top-to-bottom) order. */
export declare function matchingDnaMaterialOrder(evolving: CardDefinition, materials: CardDefinition[]): number[] | undefined;
export declare function dnaRequirementMatches(specs: {
    color?: string;
    level?: number;
    names?: string[];
    traits?: string[];
}[], materials: CardDefinition[]): boolean;
export declare function dnaMaterialSpecMatches(spec: {
    color?: string;
    level?: number;
    names?: string[];
    namesExact?: string[];
    namesInText?: string[];
    traits?: string[];
}, material: CardDefinition): boolean;
//# sourceMappingURL=digivolveCost.d.ts.map
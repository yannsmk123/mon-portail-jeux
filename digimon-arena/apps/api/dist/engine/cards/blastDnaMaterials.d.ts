export declare function blastDnaMaterialNames(cardId: string): readonly string[] | undefined;
/**
 * Whether `materialNames` covers exactly the names the keyword lists — one material per named
 * slot, matched pairwise without reuse. Order does not matter (the player chooses which of their
 * Digimon fills which slot), but every slot must be filled and nothing may be left over.
 */
export declare function blastDnaMaterialsMatch(materialNames: readonly string[], required: readonly string[]): boolean;
//# sourceMappingURL=blastDnaMaterials.d.ts.map
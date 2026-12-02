export interface AssemblyMaterialCandidate {
    instanceId: string;
    cardId: string;
}
export interface AssemblyMaterialStep {
    selected: readonly string[];
    choices: readonly {
        key: string;
        label: string;
        referenceId?: string;
    }[];
}
/**
 * Validates Assembly material sets against the engine's own recipe predicate.
 * Interchangeable trash copies share a card ID, so completion search tries each ID once per depth.
 */
export declare function assemblyRecipe(assemblyCardId: string): {
    required: number;
    reduction: number;
    completable: (selected: readonly AssemblyMaterialCandidate[], remaining: readonly AssemblyMaterialCandidate[]) => boolean;
};
/** Trash cards that fit at least one printed slot; the engine restricts Assembly materials to trash. */
export declare function assemblyMaterialCandidates(assemblyCardId: string, trash: readonly AssemblyMaterialCandidate[]): AssemblyMaterialCandidate[];
/** A complete recipe from the offered materials, or undefined when none exists. */
export declare function firstAssemblyRecipe(assemblyCardId: string, offered: readonly AssemblyMaterialCandidate[]): string[] | undefined;
/**
 * Sequential material choice where every offered material still admits a complete recipe.
 * Finishing is legal only with an empty selection (when declining is allowed) or a complete recipe.
 */
export declare function assemblyMaterialSteps(assemblyCardId: string, offered: readonly AssemblyMaterialCandidate[], allowDecline: boolean): Generator<AssemblyMaterialStep, string[], number>;
//# sourceMappingURL=assembly.d.ts.map
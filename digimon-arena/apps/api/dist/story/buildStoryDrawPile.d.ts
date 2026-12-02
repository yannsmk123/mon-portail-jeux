type Params = {
    counts: readonly (readonly [string, number])[];
    placed: readonly string[];
    opening?: readonly string[];
    substitutions?: readonly (readonly [string, string, number])[];
};
export declare function buildStoryDrawPile({ counts, placed, opening, substitutions }: Params): string[];
export {};
//# sourceMappingURL=buildStoryDrawPile.d.ts.map
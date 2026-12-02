type DeckCounts = readonly (readonly [string, number])[];
type Params = {
    base: DeckCounts;
    featured: DeckCounts;
};
export declare function buildDrillDeckCounts({ base, featured }: Params): DeckCounts;
export {};
//# sourceMappingURL=buildDrillDeckCounts.d.ts.map
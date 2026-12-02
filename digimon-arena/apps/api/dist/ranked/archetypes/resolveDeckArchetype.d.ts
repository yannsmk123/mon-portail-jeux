import type { ArchetypeReferenceIndex } from "#api/ranked/archetypes/ArchetypeReferenceIndex";
import type { ResolvedArchetype } from "#api/ranked/archetypes/ResolvedArchetype";
type Params = {
    mainDeck: readonly string[];
    providerIndex: ArchetypeReferenceIndex;
};
export declare function resolveDeckArchetype({ mainDeck, providerIndex }: Params): ResolvedArchetype;
export {};
//# sourceMappingURL=resolveDeckArchetype.d.ts.map
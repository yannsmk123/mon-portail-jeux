import type { ResolutionCandidateScope } from "#api/engine/effects/resolution/ResolutionCandidateScope";
import type { Permanent } from "@aegis/shared/schema/Permanent";
import type { CardInstance } from "@aegis/shared/schema/CardInstance";
import type { GameEngine } from "#api/engine/GameEngine";
type Params = {
    engine: GameEngine;
    scope?: ResolutionCandidateScope;
    permanent?: Permanent;
    transientCandidates?: readonly CardInstance[];
};
export declare function createResolutionCandidateReader({ engine, scope, permanent, transientCandidates, }: Params): () => readonly CardInstance[];
export {};
//# sourceMappingURL=createResolutionCandidateReader.d.ts.map
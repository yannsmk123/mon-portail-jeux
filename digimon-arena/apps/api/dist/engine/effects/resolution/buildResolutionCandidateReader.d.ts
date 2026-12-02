import type { CardInstance } from "@aegis/shared/schema/CardInstance";
import type { GameEngine } from "#api/engine/GameEngine";
import type { ResolutionCandidatePayload } from "#api/engine/effects/resolution/ResolutionCandidateScope";
type Params = {
    engine: GameEngine;
    payload: ResolutionCandidatePayload;
};
export declare function buildResolutionCandidateReader({ engine, payload }: Params): () => readonly CardInstance[];
export {};
//# sourceMappingURL=buildResolutionCandidateReader.d.ts.map
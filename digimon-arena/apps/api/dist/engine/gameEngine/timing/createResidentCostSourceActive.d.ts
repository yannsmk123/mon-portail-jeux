import type { GameEngine } from "#api/engine/GameEngine";
import type { ResidentCostSourcePayload } from "#api/engine/gameEngine/timing/ResidentCostSourcePayload";
type Params = {
    engine: GameEngine;
} & ResidentCostSourcePayload;
export declare function createResidentCostSourceActive({ engine, effect, ctx }: Params): () => boolean;
export {};
//# sourceMappingURL=createResidentCostSourceActive.d.ts.map
import type { GameEngine } from "#api/engine/GameEngine";
import type { ResidentCostSourcePayload } from "#api/engine/gameEngine/timing/ResidentCostSourcePayload";
type Params = {
    engine: GameEngine;
    payload: ResidentCostSourcePayload;
};
export declare function buildResidentCostSourceActive({ engine, payload: { effect, ctx } }: Params): () => boolean;
export {};
//# sourceMappingURL=buildResidentCostSourceActive.d.ts.map
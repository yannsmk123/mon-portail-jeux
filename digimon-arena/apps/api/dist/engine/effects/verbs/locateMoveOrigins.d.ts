import type { GameState } from "@aegis/shared/schema/GameState";
import type { MoveOrigin } from "#api/engine/effects/verbs/MoveOrigin";
type Params = {
    state: GameState;
    instanceIds: readonly string[];
};
export declare function locateMoveOrigins({ state, instanceIds }: Params): Map<string, MoveOrigin>;
export {};
//# sourceMappingURL=locateMoveOrigins.d.ts.map
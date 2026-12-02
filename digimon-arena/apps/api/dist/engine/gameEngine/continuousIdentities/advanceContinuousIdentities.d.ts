import type { GameEngine } from "#api/engine/GameEngine";
import type { ContinuousIdentitySpan } from "#api/engine/gameEngine/continuousIdentities/ContinuousIdentitySpan";
type Params = {
    engine: GameEngine;
    span: ContinuousIdentitySpan;
};
export declare function advanceContinuousIdentities({ engine, span: { from, until } }: Params): ContinuousIdentitySpan;
export {};
//# sourceMappingURL=advanceContinuousIdentities.d.ts.map
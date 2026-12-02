import type { GameEngine } from "#api/engine/GameEngine";
import type { ContinuousIdentitySpan } from "#api/engine/gameEngine/continuousIdentities/ContinuousIdentitySpan";
type Params = {
    engine: GameEngine;
    span: ContinuousIdentitySpan;
};
export declare function continuousIdentitiesWithinSpan({ engine, span: { from, until } }: Params): boolean;
export {};
//# sourceMappingURL=continuousIdentitiesWithinSpan.d.ts.map
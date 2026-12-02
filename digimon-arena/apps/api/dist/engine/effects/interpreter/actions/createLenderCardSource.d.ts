import type { CardSource } from "#api/engine/effects/CardSource";
import type { GameAccess } from "#api/engine/effects/context/gameAccess";
import type { LenderCardSourcePayload } from "#api/engine/effects/interpreter/actions/LenderCardSourcePayload";
type Params = {
    game: GameAccess;
    payload: LenderCardSourcePayload;
};
export declare function createLenderCardSource({ game, payload }: Params): CardSource;
export {};
//# sourceMappingURL=createLenderCardSource.d.ts.map
import type { Seat } from "@aegis/shared/schema/enums";
import type { GameEngine } from "#api/engine/GameEngine";
type Params = {
    engine: GameEngine;
    observer: Seat;
};
export declare function isHiddenSamplingWindow({ engine, observer }: Params): boolean;
export {};
//# sourceMappingURL=isHiddenSamplingWindow.d.ts.map
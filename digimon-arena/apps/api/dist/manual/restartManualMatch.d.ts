import type { GameEngine } from "#api/engine/GameEngine";
import { type Seat } from "@aegis/shared/schema/enums";
type Params = {
    engine: GameEngine;
    firstSeat: Seat;
};
export declare function restartManualMatch({ engine, firstSeat }: Params): Promise<void>;
export {};
//# sourceMappingURL=restartManualMatch.d.ts.map
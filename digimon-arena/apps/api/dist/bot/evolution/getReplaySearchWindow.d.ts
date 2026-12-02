import type { Seat } from "@aegis/shared/schema/enums";
import type { GameEngine } from "#api/engine/GameEngine";
import type { TrainingWindow } from "#api/bot/training/policy";
type Params = {
    engine: GameEngine;
    seat: Seat;
};
export declare function getReplaySearchWindow({ engine, seat }: Params): TrainingWindow;
export {};
//# sourceMappingURL=getReplaySearchWindow.d.ts.map
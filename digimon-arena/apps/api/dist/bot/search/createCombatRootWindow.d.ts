import type { Intent, Seat } from "@aegis/shared";
import type { GameEngine } from "#api/engine/GameEngine";
import { type TrainingWindow } from "#api/bot/training/policy";
import type { CombatSearchRequest } from "#api/bot/search/CombatSearchRequest";
type Params = {
    engine: GameEngine;
    seat: Seat;
    baseline: Intent;
    request: CombatSearchRequest;
};
export declare function createCombatRootWindow({ engine, seat, baseline, request, }: Params): {
    root: TrainingWindow;
    priors: number[];
} | undefined;
export {};
//# sourceMappingURL=createCombatRootWindow.d.ts.map
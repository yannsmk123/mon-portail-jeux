import type { Seat } from "@aegis/shared/schema/enums";
import type { GameEngine } from "#api/engine/GameEngine";
import type { MainPhaseEnd } from "#api/engine/TurnStateMachine";
type Params = {
    engine: GameEngine;
    seat: Seat;
};
export declare function resumeMainPhaseInput({ engine, seat }: Params): Promise<MainPhaseEnd>;
export {};
//# sourceMappingURL=resumeMainPhaseInput.d.ts.map
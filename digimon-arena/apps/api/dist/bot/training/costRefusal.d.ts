import type { Seat, ServerEvent } from "@aegis/shared";
import type { GameEngine } from "../../engine/GameEngine.js";
import type { TrainingWindow } from "./policy.js";
export interface TrainingForfeit {
    kind: "unaffordablePaymentRefusal";
    sourceInstanceId: string;
}
/** Training-only terminal penalty. Evaluation never installs this controller. */
export declare function costRefusalForfeit(engine: GameEngine, seat: Seat, record: (failure: TrainingForfeit) => void): {
    observeChoice(window: TrainingWindow, index: number): void;
    onEngineRejection(event: Extract<ServerEvent, {
        kind: "actionRejected";
    }>): void;
};
//# sourceMappingURL=costRefusal.d.ts.map
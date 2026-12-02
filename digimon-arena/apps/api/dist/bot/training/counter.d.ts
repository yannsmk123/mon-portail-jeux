import type { Seat } from "@aegis/shared";
import type { GameEngine } from "../../engine/GameEngine.js";
import type { CounterContext } from "../policy.js";
import type { TrainingAction } from "./actions.js";
/** Preserve every published Counter route and expose its own visible evolution materials. */
export declare function counterActions(engine: GameEngine, seat: Seat, context: CounterContext): TrainingAction[];
//# sourceMappingURL=counter.d.ts.map
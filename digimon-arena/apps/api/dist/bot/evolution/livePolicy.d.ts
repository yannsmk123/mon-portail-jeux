import type { Seat } from "@aegis/shared";
import type { GameEngine } from "../../engine/GameEngine.js";
import type { Decklist } from "../../engine/setup.js";
import type { BotOptions } from "../BotPlayer.js";
/** An explicit preview policy is validated before admitting rooms. */
export declare function startEvolvedBots(environment: NodeJS.ProcessEnv): Promise<void>;
export declare function stopEvolvedBots(): void;
/** The scorer sees the same filtered observations used in the evaluation harness. */
export declare function evolvedBotOptions(input: {
    engine: GameEngine;
    seat: Seat;
    seed?: number;
    decks: readonly [Decklist, Decklist];
}): BotOptions | undefined;
//# sourceMappingURL=livePolicy.d.ts.map
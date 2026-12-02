import type { Seat } from "@aegis/shared";
import type { GameEngine } from "../engine/GameEngine.js";
import type { Decklist } from "../engine/setup.js";
import type { BotOptions } from "./BotPlayer.js";
/** Called once before admitting rooms. An explicitly configured incompatible model fails startup. */
export declare function startBotInference(environment: NodeJS.ProcessEnv): Promise<void>;
export declare function stopBotInference(): Promise<void>;
/** Deck membership is checked before dealing; only player-visible observations reach the scorer. */
export declare function trainedBotOptions(input: {
    engine: GameEngine;
    seat: Seat;
    decks: readonly [Decklist, Decklist];
}): BotOptions | undefined;
//# sourceMappingURL=inferenceRuntime.d.ts.map
import type { Seat } from "@aegis/shared/schema/enums";
import type { GameEngine } from "#api/engine/GameEngine";
import type { BotOptions } from "#api/bot/BotPlayer";
import { type DefaultBotDeck } from "#api/bot/defaultBotProgram";
export declare function defaultBotOptions(input: {
    engine: GameEngine;
    seat: Seat;
    deck?: DefaultBotDeck;
    options?: BotOptions;
}): BotOptions;
//# sourceMappingURL=defaultBotOptions.d.ts.map
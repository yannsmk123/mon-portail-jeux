import type { BotDifficulty } from "@aegis/shared/bot/BotDifficulty";
import type { BotStyle } from "@aegis/shared/bot/BotStyle";
import type { Seat } from "@aegis/shared/schema/enums";
import type { BotOptions } from "#api/bot/BotPlayer";
import { type DefaultBotDeck } from "#api/bot/defaultBotProgram";
import type { LevelSearchTiming } from "#api/bot/levels/LevelSearchTiming";
import type { GameEngine } from "#api/engine/GameEngine";
type Params = {
    difficulty: BotDifficulty;
    style: BotStyle;
    engine: GameEngine;
    seat: Seat;
    deck: DefaultBotDeck;
    seed: number;
    searchTiming?: LevelSearchTiming;
};
export declare function createLevelBotOptions({ difficulty, style, engine, seat, deck, seed, searchTiming, }: Params): BotOptions;
export {};
//# sourceMappingURL=createLevelBotOptions.d.ts.map
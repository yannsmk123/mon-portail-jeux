import { BotStyle } from "@aegis/shared/bot/BotStyle";
import type { Seat } from "@aegis/shared/schema/enums";
import type { BotOptions } from "#api/bot/BotPlayer";
import { type DefaultBotDeck } from "#api/bot/defaultBotProgram";
import { BotArm } from "#api/bot/experiment/BotArm";
import type { GameEngine } from "#api/engine/GameEngine";
interface CreateBotArmOptionsParams {
    arm: BotArm;
    engine: GameEngine;
    seat: Seat;
    deck: DefaultBotDeck;
    onFallback: () => void;
    style?: BotStyle;
}
export declare function createBotArmOptions({ arm, engine, seat, deck, onFallback, style, }: CreateBotArmOptionsParams): BotOptions | undefined;
export {};
//# sourceMappingURL=createBotArmOptions.d.ts.map
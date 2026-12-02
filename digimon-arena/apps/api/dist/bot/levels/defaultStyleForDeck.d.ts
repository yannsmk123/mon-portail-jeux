import { BotStyle } from "@aegis/shared/bot/BotStyle";
import type { DefaultBotDeck } from "#api/bot/defaultBotProgram";
type Params = {
    deck: DefaultBotDeck;
    archetype?: string;
};
export declare function defaultStyleForDeck({ deck, archetype }: Params): BotStyle;
export {};
//# sourceMappingURL=defaultStyleForDeck.d.ts.map
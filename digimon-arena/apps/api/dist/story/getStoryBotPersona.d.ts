import type { BotPersona } from "@aegis/shared/bot/personas/BotPersona";
import type { ScenarioFixture } from "#api/engine/scenario/types";
type Params = {
    battleId: string;
    fixture: ScenarioFixture;
};
export declare function getStoryBotPersona({ battleId, fixture }: Params): BotPersona | undefined;
export {};
//# sourceMappingURL=getStoryBotPersona.d.ts.map
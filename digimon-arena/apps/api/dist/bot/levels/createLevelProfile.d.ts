import type { BotDifficulty } from "@aegis/shared/bot/BotDifficulty";
import type { BotStyle } from "@aegis/shared/bot/BotStyle";
import { type BotProfile } from "#api/bot/profiles";
type Params = {
    difficulty: BotDifficulty;
    style: BotStyle;
};
export declare function createLevelProfile({ difficulty, style }: Params): BotProfile;
export {};
//# sourceMappingURL=createLevelProfile.d.ts.map
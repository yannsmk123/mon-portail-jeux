import type { TurnPlannerParameters } from "#api/bot/evolution/defaultTurnPlannerParameters";
import { type BotProfile } from "#api/bot/profiles";
type Params = {
    parameters: TurnPlannerParameters;
    profile: BotProfile;
};
export declare function createStyledPlannerParameters({ parameters, profile }: Params): TurnPlannerParameters;
export {};
//# sourceMappingURL=createStyledPlannerParameters.d.ts.map
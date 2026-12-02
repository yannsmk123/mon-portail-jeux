import type { DecisionAnswer } from "#api/bot/decisions/DecisionAnswer";
import type { BotProfile } from "#api/bot/profiles";
import type { BotView } from "#api/bot/view";
type Params = {
    view: BotView;
    permanentId: string;
    profile: BotProfile;
};
export declare function explainEvadeResponse({ view, permanentId, profile }: Params): DecisionAnswer;
export {};
//# sourceMappingURL=explainEvadeResponse.d.ts.map
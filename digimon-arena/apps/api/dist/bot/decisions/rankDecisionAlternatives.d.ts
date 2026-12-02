import type { DecisionRequest } from "@aegis/shared/protocol/events";
import type { BotProfile } from "#api/bot/profiles";
import type { BotView } from "#api/bot/view";
type Params = {
    request: DecisionRequest;
    profile: BotProfile;
    view?: BotView;
};
export declare function rankDecisionAlternatives(params: Params): number[];
export {};
//# sourceMappingURL=rankDecisionAlternatives.d.ts.map
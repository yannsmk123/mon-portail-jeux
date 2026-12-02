import type { DecisionRequest } from "@aegis/shared/protocol/events";
import type { DecisionAnswer } from "#api/bot/decisions/DecisionAnswer";
import type { BotProfile } from "#api/bot/profiles";
import { type BotView } from "#api/bot/view";
type Params = {
    view: BotView | undefined;
    request: DecisionRequest;
    profile: BotProfile;
};
export declare function explainOptionalDecision({ view, request, profile }: Params): DecisionAnswer;
export {};
//# sourceMappingURL=explainOptionalDecision.d.ts.map
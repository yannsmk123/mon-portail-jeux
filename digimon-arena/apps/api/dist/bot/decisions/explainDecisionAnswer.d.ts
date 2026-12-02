import type { DecisionRequest } from "@aegis/shared/protocol/events";
import type { DecisionAnswer } from "#api/bot/decisions/DecisionAnswer";
import type { BotProfile } from "#api/bot/profiles";
import type { BotView } from "#api/bot/view";
type Params = {
    view: BotView | undefined;
    request: DecisionRequest;
    profile: BotProfile;
    preferBeneficialSelections?: boolean;
    preferFreeOptionSelections?: boolean;
};
export declare function explainDecisionAnswer(params: Params): DecisionAnswer;
export {};
//# sourceMappingURL=explainDecisionAnswer.d.ts.map
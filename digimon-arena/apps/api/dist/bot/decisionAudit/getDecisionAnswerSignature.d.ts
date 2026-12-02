import type { DecisionRequest } from "@aegis/shared/protocol/events";
import type { Intent } from "@aegis/shared/protocol/intents";
import type { BotView } from "#api/bot/view";
type Params = {
    view: BotView | undefined;
    request: DecisionRequest;
    intent: Intent;
};
export declare function getDecisionAnswerSignature({ view, request, intent }: Params): string;
export {};
//# sourceMappingURL=getDecisionAnswerSignature.d.ts.map
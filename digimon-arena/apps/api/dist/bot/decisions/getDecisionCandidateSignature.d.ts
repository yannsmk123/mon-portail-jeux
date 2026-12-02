import type { DecisionRequest } from "@aegis/shared/protocol/events";
import type { BotView } from "#api/bot/view";
type Params = {
    view: BotView | undefined;
    request: DecisionRequest;
    instanceId: string;
};
export declare function getDecisionCandidateSignature({ view, request, instanceId }: Params): string;
export {};
//# sourceMappingURL=getDecisionCandidateSignature.d.ts.map
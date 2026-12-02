import type { DecisionRequest } from "@aegis/shared/protocol/events";
import type { BotView } from "#api/bot/view";
type Params = {
    instanceId: string;
    request: DecisionRequest;
    view?: BotView;
};
export declare function getVisibleDecisionCardValue({ instanceId, request, view }: Params): number;
export {};
//# sourceMappingURL=getVisibleDecisionCardValue.d.ts.map
import type { DecisionRequest } from "@aegis/shared/protocol/events";
import type { BotView } from "#api/bot/view";
type Params = {
    request: DecisionRequest;
    view?: BotView;
    index: number;
};
export declare function getChoiceLabelPreference(params: Params): number;
export {};
//# sourceMappingURL=getChoiceLabelPreference.d.ts.map
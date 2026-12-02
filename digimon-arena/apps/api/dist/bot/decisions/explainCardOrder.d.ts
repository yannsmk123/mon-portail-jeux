import type { DecisionRequest } from "@aegis/shared/protocol/events";
import { DecisionBasis } from "#api/bot/decisions/DecisionBasis";
import type { BotView } from "#api/bot/view";
type Params = {
    view: BotView | undefined;
    request: DecisionRequest;
};
export type CardOrder = {
    order: string[];
    basis: DecisionBasis;
};
export declare function explainCardOrder({ view, request }: Params): CardOrder;
export {};
//# sourceMappingURL=explainCardOrder.d.ts.map
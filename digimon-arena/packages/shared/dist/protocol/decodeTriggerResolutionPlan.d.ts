import type { OrderTriggersResponse } from "#shared/protocol/intents";
type Params = {
    response: OrderTriggersResponse;
    triggerKeys: readonly string[];
    supportsIndexes: boolean;
};
export declare function decodeTriggerResolutionPlan({ response, triggerKeys, supportsIndexes, }: Params): OrderTriggersResponse | undefined;
export {};
//# sourceMappingURL=decodeTriggerResolutionPlan.d.ts.map
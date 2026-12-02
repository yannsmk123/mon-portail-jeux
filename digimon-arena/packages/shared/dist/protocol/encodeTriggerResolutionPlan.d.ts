import type { OrderTriggersResponse } from "#shared/protocol/intents";
type Params = {
    response: OrderTriggersResponse;
    triggerKeys: readonly string[];
    supportsIndexes: boolean;
};
export declare function encodeTriggerResolutionPlan({ response, triggerKeys, supportsIndexes }: Params): OrderTriggersResponse;
export {};
//# sourceMappingURL=encodeTriggerResolutionPlan.d.ts.map
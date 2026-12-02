/**
 * Build the per-instance key an `orderTriggers` decision uses to identify one
 * triggering permanent's effect. `effectKey` alone (`cardId/effect-index`) is
 * shared by every permanent of the same card, so two copies of the same card
 * triggering simultaneously would collide on a single decision entry — see
 * resolverDecisions.ts. Prefixing with the source permanent's `instanceId`
 * (unique per physical card, unlike `cardId`) makes each entry independently
 * addressable end-to-end: engine -> DecisionRequest -> client overlay ->
 * respondDecision -> engine resolution.
 */
export declare function buildTriggerKey(instanceId: string, effectKey: string): string;
/** Inverse of `buildTriggerKey`. Tolerates a bare (pre-fix or malformed) key by treating it as the effectKey with an empty instanceId. */
export declare function parseTriggerKey(triggerKey: string): {
    instanceId: string;
    effectKey: string;
};
//# sourceMappingURL=triggerKey.d.ts.map
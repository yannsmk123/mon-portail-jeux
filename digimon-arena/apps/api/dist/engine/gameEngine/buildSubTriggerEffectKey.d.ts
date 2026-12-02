import type { SubTriggerSubscription } from "#api/engine/effects/subtriggers";
export type SubTriggerKeySource = Pick<SubTriggerSubscription, "event" | "description" | "sourcePermanentId" | "sourceInstanceId" | "dedupeKey" | "oncePerTurnKey" | "identicalInstallOrdinal">;
export declare function buildSubTriggerEffectKey(sub: SubTriggerKeySource): string;
//# sourceMappingURL=buildSubTriggerEffectKey.d.ts.map
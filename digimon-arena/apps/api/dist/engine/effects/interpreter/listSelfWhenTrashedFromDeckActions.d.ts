import type { Action } from "@aegis/shared";
import type { EffectContext } from "#api/engine/effects/EffectContext";
type SubTriggerAction = Extract<Action, {
    kind: "SubTrigger";
}>;
export declare function listSelfWhenTrashedFromDeckActions(ctx: EffectContext): SubTriggerAction[];
export {};
//# sourceMappingURL=listSelfWhenTrashedFromDeckActions.d.ts.map
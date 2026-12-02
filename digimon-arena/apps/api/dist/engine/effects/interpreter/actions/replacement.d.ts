import type { EffectContext } from "../../EffectContext.js";
import type { Action } from "@aegis/shared";
/**
 * Install a replacement effect. `reduceCost` records a cost delta the play/digivolve
 * cost step subtracts; `instead`/`prevent` run a payload when the engine consults the
 * replacement before the replaced event. A "raw" event is a loud gap.
 */
export declare function runReplacement(ctx: EffectContext, action: Extract<Action, {
    kind: "Replacement";
}>): Promise<void>;
export declare function runPrevent(ctx: EffectContext, action: Extract<Action, {
    kind: "Prevent";
}>): Promise<void>;
//# sourceMappingURL=replacement.d.ts.map
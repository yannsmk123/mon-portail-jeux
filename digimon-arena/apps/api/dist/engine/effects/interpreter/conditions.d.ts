import type { EffectContext } from "../EffectContext.js";
import type { Condition } from "@aegis/shared";
/** Evaluate a parsed Condition. An unrecognized ("raw") condition is treated as
 *  unmet so the interpreter never guesses a gate it could not parse. */
export declare function evaluateCondition(ctx: EffectContext, cond: Condition): boolean;
//# sourceMappingURL=conditions.d.ts.map
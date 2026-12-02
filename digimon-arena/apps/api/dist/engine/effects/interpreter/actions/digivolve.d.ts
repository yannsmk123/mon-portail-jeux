import type { EffectContext } from "../../EffectContext.js";
import type { Action } from "@aegis/shared";
/**
 * Synchronous preflight for an optional effect-driven digivolution. It mirrors the source
 * zones, destination filter and printed-requirement gate used by runDigivolve, but opens no
 * target/card decisions. The resolver remains authoritative for payment and mutation.
 */
export declare function canAttemptDigivolve(ctx: EffectContext, action: Extract<Action, {
    kind: "Digivolve";
}>): boolean;
/**
 * `canAttemptDigivolve` before the action's cost is paid. A placement cost binds the exact
 * base that the following digivolve must use; before payment that binding does not exist, so
 * preflight against the cost's host filter instead. This keeps the cost transactional: with no
 * legal evolution, the source card is not first moved under the host (EX10-066, KB Q6558).
 */
export declare function canAttemptDigivolveBeforeCost(ctx: EffectContext, action: Extract<Action, {
    kind: "Digivolve";
}>): boolean;
export declare function runDigivolve(ctx: EffectContext, action: Extract<Action, {
    kind: "Digivolve";
}>): Promise<void>;
export declare function runDigivolveViaPlacement(ctx: EffectContext, action: Extract<Action, {
    kind: "DigivolveViaPlacement";
}>): Promise<void>;
//# sourceMappingURL=digivolve.d.ts.map
import type { Seat, ServerEvent } from "@aegis/shared";
import { EffectTiming } from "@aegis/shared";
import type { CollectedEffect } from "../effects/collect.js";
import type { DecisionManager } from "./index.js";
import type { ResolutionPlan } from "./resolutionPlan.js";
export interface ResolverDecisions {
    /**
     * Ask the controller which simultaneously-activatable effect to resolve next;
     * the resolver calls this only when multiple effects need ordering. Resolves to
     * its index into `active`, or null only for the manager's timeout/cancellation
     * fallback. With a `plan`, the prompt accepts a full resolution plan and is skipped
     * while the plan already orders every offered effect. `waiting` is shown, never offered.
     */
    chooseOrder(seat: Seat, active: readonly CollectedEffect[], timing?: EffectTiming, plan?: ResolutionPlan, waiting?: readonly CollectedEffect[]): Promise<number | null>;
    /** Ask the controller whether to use an optional effect (true = use, false = skip), unless `plan` presets it. */
    askOptional(seat: Seat, collected: CollectedEffect, plan?: ResolutionPlan): Promise<boolean>;
}
export declare function createResolverDecisions(manager: DecisionManager, beforeRequest?: () => Promise<void>, emit?: (event: ServerEvent) => void): ResolverDecisions;
export declare function effectTextMayAskYesNo(text: string): boolean;
//# sourceMappingURL=resolverDecisions.d.ts.map
import type { RuntimeReferenceRegistry } from "#api/engine/snapshot/RuntimeReferenceRegistry";
import type { ResolutionPlanState } from "#api/engine/decisions/ResolutionPlanState";
import type { RuntimeCallbackRegistry } from "#api/engine/snapshot/RuntimeCallbackRegistry";
import type { RuntimeObjectRegistry } from "#api/engine/snapshot/RuntimeObjectRegistry";
import type { RuntimeGraphSnapshot } from "#api/engine/snapshot/RuntimeGraphSnapshot";
import type { CollectedEffect } from "../effects/collect.js";
/**
 * A controller's plan for the simultaneous effects of one timing window: the order they
 * resolve in and preset answers to the yes/no questions each effect asks.
 *
 * The resolver re-collects after every resolution, so it still asks "which effect next?"
 * once per effect. The plan answers those repeat prompts for the controller while an effect
 * they ordered is still offered and every offered effect was already in front of them. A
 * newly triggered effect reopens the prompt, and so does a remainder they left unordered
 * once the ordered effects have resolved. One plan lives exactly as long as its timing window, so an
 * answer never leaks into a later window where the same card triggers again.
 */
type SnapshotParams = {
    callbacks?: RuntimeCallbackRegistry;
    objects?: RuntimeObjectRegistry;
    references?: RuntimeReferenceRegistry;
};
type RestoreParams = {
    snapshot: RuntimeGraphSnapshot;
    callbacks?: RuntimeCallbackRegistry;
    objects?: RuntimeObjectRegistry;
    references?: RuntimeReferenceRegistry;
};
export declare class ResolutionPlan {
    private order;
    private presets;
    private seen;
    private activationKeys;
    private usedKeys;
    private grantSourceInstances;
    getRuntimeState(): ResolutionPlanState;
    restoreRuntimeState(state: unknown): void;
    snapshot({ callbacks, objects, references }?: SnapshotParams): RuntimeGraphSnapshot;
    restore({ snapshot, callbacks, objects, references }: RestoreParams): void;
    /** Keep each event's key stable as earlier activations leave this window's pending list. */
    keyFor(collected: CollectedEffect): string;
    /** Record a controller's answer to `offered`. Keys it orders move to the front; earlier plans keep the rest. */
    adopt(order: readonly string[], optionalAnswers?: Readonly<Record<string, boolean>>, offered?: readonly string[]): void;
    /** The planned key to resolve next, or undefined when no ordered key is offered or an offered key is new. */
    nextOf(offered: readonly string[]): string | undefined;
    /** The preset answer (true = use, false = skip) for this effect's yes/no questions, if any. */
    presetFor(key: string): boolean | undefined;
}
export {};
//# sourceMappingURL=resolutionPlan.d.ts.map
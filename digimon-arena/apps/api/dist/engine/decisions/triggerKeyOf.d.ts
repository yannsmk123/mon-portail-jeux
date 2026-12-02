import type { CollectedEffect } from "../effects/collect.js";
/**
 * The base `orderTriggers` key. ResolutionPlan adds stable per-occurrence suffixes
 * when the same watcher has multiple pending activations in a timing window.
 */
export declare function triggerKeyOf(collected: CollectedEffect, sourceInstanceId?: string): string;
//# sourceMappingURL=triggerKeyOf.d.ts.map
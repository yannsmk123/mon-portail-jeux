import type { CardInstance, Permanent } from "@aegis/shared";
import type { ReplacementSubscriptionPrevent } from "./subtriggers.js";
/** CR §16-19: order the top-card payment with the other reactions to this deletion. */
export declare function armorPurgeLeaveReplacements(permanentIds: readonly string[], deps: {
    permanentById(id: string): Permanent | undefined;
    hasArmorPurge(id: string): boolean;
    purge(id: string): Promise<CardInstance | undefined>;
}): ReplacementSubscriptionPrevent[];
//# sourceMappingURL=armorPurge.d.ts.map
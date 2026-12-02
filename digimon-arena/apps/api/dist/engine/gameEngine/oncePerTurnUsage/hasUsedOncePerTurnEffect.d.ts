import { type CardInstance } from "@aegis/shared";
import { type CardStateLookup } from "#api/engine/cards/CardSource";
import type { UseTracker } from "#api/engine/effects/kernel";
import type { FieldCardRole } from "#api/engine/gameEngine/oncePerTurnUsage/FieldCardRole";
type Params = {
    instance: CardInstance;
    role: FieldCardRole;
    tracker: UseTracker;
    lookup: CardStateLookup;
};
export declare function hasUsedOncePerTurnEffect({ instance, role, tracker, lookup }: Params): boolean;
export {};
//# sourceMappingURL=hasUsedOncePerTurnEffect.d.ts.map
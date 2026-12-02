import { type Permanent, type Seat } from "@aegis/shared";
import type { ReplacementSubscriptionPrevent } from "#api/engine/effects/subtriggers";
type ScapegoatReactionSource = {
    sourceCardId: string;
    sourceInstanceId: string;
    sourcePermanentId: string;
};
type ScapegoatReactionDeps = {
    permanentById(id: string): Permanent | undefined;
    hasScapegoat(id: string): boolean;
    sacrificeCandidates(holder: Permanent): Permanent[];
    select(seat: Seat, candidateInstanceIds: string[], min: number, promptText: string, source: ScapegoatReactionSource): Promise<string | undefined>;
    announce(saved: Permanent, sacrifice: Permanent): void;
};
export declare const SCAPEGOAT_EFFECT_TEXT = "\uFF1CScapegoat\uFF1E: you may delete 1 of your other Digimon to prevent this Digimon's deletion.";
export declare function scapegoatLeaveReplacements(permanentIds: readonly string[], deps: ScapegoatReactionDeps): ReplacementSubscriptionPrevent[];
export {};
//# sourceMappingURL=scapegoatLeaveReplacements.d.ts.map
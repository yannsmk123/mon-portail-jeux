import type { Permanent, Seat } from "@aegis/shared";
import type { ReplacementSubscriptionPrevent } from "#api/engine/effects/subtriggers";
type FragmentReactionSource = {
    sourceCardId: string;
    sourceInstanceId: string;
    sourcePermanentId: string;
};
type FragmentReactionDeps = {
    permanentById(id: string): Permanent | undefined;
    fragmentCount(id: string): number | undefined;
    select(seat: Seat, candidateInstanceIds: string[], bounds: {
        min: number;
        max: number;
        declinesCost: boolean;
    }, promptText: string, source: FragmentReactionSource): Promise<string[]>;
    trash(hostPermanentId: string, instanceIds: string[], provenance: {
        byEffectSeat: Seat;
        byEffectCardId: string;
    }): Promise<unknown>;
    announce(saved: Permanent): void;
};
export declare const FRAGMENT_EFFECT_TEXT = "\uFF1CFragment\uFF1E: you may trash the specified number of this Digimon's digivolution cards to prevent its deletion.";
export declare function fragmentLeaveReplacements(permanentIds: readonly string[], deps: FragmentReactionDeps): ReplacementSubscriptionPrevent[];
export {};
//# sourceMappingURL=fragmentLeaveReplacements.d.ts.map
import type { Permanent, Seat } from "@aegis/shared";
import type { RemovalCause } from "../EffectContext.js";
import type { ReplacementSubscriptionInstead } from "../subtriggers.js";
import type { PrimitivesContext } from "./context.js";
/** A live Partition clause and the exact materials its declaration requires. */
declare function partitionCandidate(permanent: Permanent): {
    holderPermanentId: string;
    seat: Seat;
    assignments: string[][];
    partitionSourceInstanceId: string;
    partitionSourceCardId: string;
    partitionSourceRole: "stack" | "top";
} | undefined;
type PartitionCandidate = NonNullable<ReturnType<typeof partitionCandidate>>;
/** CR 16-29-2: Partition competes with every other immediate would-leave effect. */
export declare function partitionLeaveReplacements(permanentIds: readonly string[], deps: {
    permanentById(id: string): Permanent | undefined;
    hasPartition(id: string): boolean;
    confirm(candidate: PartitionCandidate, assignment: readonly string[]): Promise<boolean>;
    choose(candidate: PartitionCandidate, assignments: readonly (readonly string[])[], min: number): Promise<readonly string[]>;
    play(sourceInstanceId: string, materialIds: string[]): Promise<unknown>;
}): ReplacementSubscriptionInstead[];
/** Shared Partition source capture and replay for qualifying battle-area removals (§16-29). */
export declare function createPartitionReactions(pc: PrimitivesContext): {
    capture: (permanentIds: readonly string[], cause: RemovalCause, resolvingSeat?: Seat) => {
        holderPermanentId: string;
        seat: Seat;
        assignments: string[][];
        partitionSourceInstanceId: string;
        partitionSourceCardId: string;
        partitionSourceRole: "stack" | "top";
    }[];
    captureReturns: (instanceIds: readonly string[], resolvingSeat?: Seat, destination?: "handOrDeck" | "security") => {
        holderPermanentId: string;
        seat: Seat;
        assignments: string[][];
        partitionSourceInstanceId: string;
        partitionSourceCardId: string;
        partitionSourceRole: "stack" | "top";
    }[];
    resolve: (candidates: ReturnType<(permanentIds: readonly string[], cause: RemovalCause, resolvingSeat?: Seat) => {
        holderPermanentId: string;
        seat: Seat;
        assignments: string[][];
        partitionSourceInstanceId: string;
        partitionSourceCardId: string;
        partitionSourceRole: "stack" | "top";
    }[]>, movedInstanceIds?: readonly string[]) => Promise<void>;
};
export {};
//# sourceMappingURL=partition.d.ts.map
import type { Permanent } from "@aegis/shared";
import { type PartitionClause } from "#api/engine/combat/keywords";
type Params = {
    clauses: readonly PartitionClause[];
    sources: readonly Permanent["stack"][number][];
};
export declare function listPartitionAssignments(params: Params): string[][];
export {};
//# sourceMappingURL=listPartitionAssignments.d.ts.map
import { partitionClauseMatches } from "#api/engine/combat/keywords";
function collectAssignments({ clauses, sources }) {
    if (clauses.length === 0) {
        return [[]];
    }
    const [clause, ...remainingClauses] = clauses;
    return [...sources].flatMap((source, index) => {
        if (!partitionClauseMatches(clause, source.cardId)) {
            return [];
        }
        const remainingSources = sources.filter((_, sourceIndex) => sourceIndex !== index);
        return collectAssignments({ clauses: remainingClauses, sources: remainingSources }).map((rest) => [
            source.instanceId,
            ...rest,
        ]);
    });
}
export function listPartitionAssignments(params) {
    const unique = new Map();
    for (const assignment of collectAssignments(params)) {
        const key = [...assignment].sort().join("\u0000");
        if (!unique.has(key)) {
            unique.set(key, assignment);
        }
    }
    return [...unique.values()];
}

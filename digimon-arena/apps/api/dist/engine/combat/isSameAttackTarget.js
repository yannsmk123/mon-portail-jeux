export function isSameAttackTarget(current, candidate) {
    if (current === undefined || current.kind !== candidate.kind) {
        return false;
    }
    return current.kind === "player" || (candidate.kind === "permanent" && current.permanentId === candidate.permanentId);
}

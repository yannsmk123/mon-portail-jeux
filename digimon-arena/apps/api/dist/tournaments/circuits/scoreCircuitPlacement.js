export function scoreCircuitPlacement({ placement, pointsTable, participationPoints }) {
    if (placement === null) {
        return participationPoints;
    }
    const tier = pointsTable.find((entry) => placement <= entry.maxPlacement);
    return participationPoints + (tier?.points ?? 0);
}

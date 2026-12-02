export function rankCircuitStandings(totals) {
    const ordered = [...totals].sort((left, right) => right.points - left.points ||
        compareBestPlacement(left.bestPlacement, right.bestPlacement) ||
        left.displayName.localeCompare(right.displayName) ||
        left.accountId.localeCompare(right.accountId));
    let position = 0;
    return ordered.map((entry, index) => {
        const previous = ordered[index - 1];
        if (!previous || previous.points !== entry.points || previous.bestPlacement !== entry.bestPlacement) {
            position = index + 1;
        }
        return { ...entry, position };
    });
}
function compareBestPlacement(left, right) {
    return (left ?? Number.POSITIVE_INFINITY) - (right ?? Number.POSITIVE_INFINITY);
}

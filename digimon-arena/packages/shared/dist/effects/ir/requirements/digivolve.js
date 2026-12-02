// Structured digivolution prerequisites, printed and granted.
/**
 * Whether choosing this alternate path does more than set the digivolve cost. A path with
 * no such rider is interchangeable with a printed EvoCost of the same cost.
 */
export function digivolutionRequirementHasSideEffect(requirement) {
    return requirement.placementCost !== undefined || requirement.burstDigivolve !== undefined;
}
//# sourceMappingURL=digivolve.js.map
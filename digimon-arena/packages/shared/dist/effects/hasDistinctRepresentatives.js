function augment(member, valueSets, visited, valueToMember) {
    for (const value of valueSets[member] ?? []) {
        if (visited.has(value))
            continue;
        visited.add(value);
        const holder = valueToMember.get(value);
        if (holder === undefined || augment(holder, valueSets, visited, valueToMember)) {
            valueToMember.set(value, member);
            return true;
        }
    }
    return false;
}
export function hasDistinctRepresentatives(valueSets) {
    const valueToMember = new Map();
    for (let member = 0; member < valueSets.length; member += 1) {
        if (!augment(member, valueSets, new Set(), valueToMember))
            return false;
    }
    return true;
}
//# sourceMappingURL=hasDistinctRepresentatives.js.map
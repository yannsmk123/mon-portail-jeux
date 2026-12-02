import { PackRarity } from "#shared/packOpening/PackRarity";
export function findPackRarity(value) {
    if (typeof value !== "string") {
        return undefined;
    }
    return Object.values(PackRarity).find((entry) => entry.value === value);
}
//# sourceMappingURL=findPackRarity.js.map
import { TournamentCategory } from "#shared/tournaments/TournamentCategory";
export function isTournamentCategory(value) {
    return typeof value === "string" && Object.values(TournamentCategory).some((category) => category.value === value);
}
//# sourceMappingURL=isTournamentCategory.js.map
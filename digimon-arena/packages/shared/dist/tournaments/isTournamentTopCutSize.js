import { TOURNAMENT_TOP_CUT_SIZES } from "#shared/tournaments/TournamentTopCutSize";
export function isTournamentTopCutSize(value) {
    return typeof value === "number" && TOURNAMENT_TOP_CUT_SIZES.some((size) => size === value);
}
//# sourceMappingURL=isTournamentTopCutSize.js.map
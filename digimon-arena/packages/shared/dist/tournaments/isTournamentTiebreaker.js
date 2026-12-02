import { TournamentTiebreaker } from "#shared/tournaments/TournamentTiebreaker";
export function isTournamentTiebreaker(value) {
    return typeof value === "string" && Object.values(TournamentTiebreaker).some((entry) => entry.value === value);
}
//# sourceMappingURL=isTournamentTiebreaker.js.map
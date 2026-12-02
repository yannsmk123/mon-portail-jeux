import { TournamentRoundStartMode } from "#shared/tournaments/TournamentRoundStartMode";
export function isTournamentRoundStartMode(value) {
    return typeof value === "string" && Object.values(TournamentRoundStartMode).some((mode) => mode.value === value);
}
//# sourceMappingURL=isTournamentRoundStartMode.js.map
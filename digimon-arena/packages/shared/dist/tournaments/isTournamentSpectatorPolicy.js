import { TournamentSpectatorPolicy } from "#shared/tournaments/TournamentSpectatorPolicy";
export function isTournamentSpectatorPolicy(value) {
    return typeof value === "string" && Object.values(TournamentSpectatorPolicy).some((policy) => policy.value === value);
}
//# sourceMappingURL=isTournamentSpectatorPolicy.js.map
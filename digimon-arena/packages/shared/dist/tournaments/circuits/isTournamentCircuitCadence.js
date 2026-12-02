import { TournamentCircuitCadence } from "#shared/tournaments/circuits/TournamentCircuitCadence";
export function isTournamentCircuitCadence(value) {
    return (typeof value === "string" && Object.values(TournamentCircuitCadence).some((cadence) => cadence.value === value));
}
//# sourceMappingURL=isTournamentCircuitCadence.js.map
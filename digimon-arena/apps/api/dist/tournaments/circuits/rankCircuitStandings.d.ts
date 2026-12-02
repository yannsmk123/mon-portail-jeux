import type { TournamentCircuitStanding } from "@aegis/shared/tournaments/circuits/TournamentCircuitContracts";
export type CircuitStandingTotals = Omit<TournamentCircuitStanding, "position">;
export declare function rankCircuitStandings(totals: readonly CircuitStandingTotals[]): TournamentCircuitStanding[];
//# sourceMappingURL=rankCircuitStandings.d.ts.map
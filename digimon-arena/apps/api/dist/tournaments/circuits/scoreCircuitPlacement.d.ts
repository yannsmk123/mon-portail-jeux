import type { TournamentCircuitPointsTier } from "@aegis/shared/tournaments/circuits/TournamentCircuitContracts";
type Params = {
    placement: number | null;
    pointsTable: readonly TournamentCircuitPointsTier[];
    participationPoints: number;
};
export declare function scoreCircuitPlacement({ placement, pointsTable, participationPoints }: Params): number;
export {};
//# sourceMappingURL=scoreCircuitPlacement.d.ts.map
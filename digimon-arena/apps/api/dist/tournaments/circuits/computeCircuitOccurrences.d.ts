import type { TournamentCircuitSchedule } from "@aegis/shared/tournaments/circuits/TournamentCircuitContracts";
type Params = {
    schedule: TournamentCircuitSchedule;
    timeZone: string;
    from: number;
    to: number;
};
export declare function computeCircuitOccurrences({ schedule, timeZone, from, to }: Params): number[];
export {};
//# sourceMappingURL=computeCircuitOccurrences.d.ts.map
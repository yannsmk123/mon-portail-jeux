export declare const TournamentCircuitCadence: {
    readonly WEEKLY: {
        readonly name: "WEEKLY";
        readonly value: "weekly";
        readonly firstDay: 0;
        readonly lastDay: 6;
        readonly labelKey: "tournaments.circuits.cadence.weekly";
    };
    readonly MONTHLY: {
        readonly name: "MONTHLY";
        readonly value: "monthly";
        readonly firstDay: 1;
        readonly lastDay: 31;
        readonly labelKey: "tournaments.circuits.cadence.monthly";
    };
};
export type TournamentCircuitCadence = (typeof TournamentCircuitCadence)[keyof typeof TournamentCircuitCadence]["value"];
//# sourceMappingURL=TournamentCircuitCadence.d.ts.map
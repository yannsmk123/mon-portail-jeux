export declare const TournamentCircuitStatus: {
    readonly ACTIVE: {
        readonly name: "ACTIVE";
        readonly value: "active";
        readonly isClosed: false;
        readonly labelKey: "tournaments.circuits.status.active";
    };
    readonly FINISHED: {
        readonly name: "FINISHED";
        readonly value: "finished";
        readonly isClosed: true;
        readonly labelKey: "tournaments.circuits.status.finished";
    };
    readonly CANCELLED: {
        readonly name: "CANCELLED";
        readonly value: "cancelled";
        readonly isClosed: true;
        readonly labelKey: "tournaments.circuits.status.cancelled";
    };
};
export type TournamentCircuitStatus = (typeof TournamentCircuitStatus)[keyof typeof TournamentCircuitStatus]["value"];
//# sourceMappingURL=TournamentCircuitStatus.d.ts.map
export declare const TournamentCancellationReason: {
    readonly ORGANIZER_NO_SHOW: {
        readonly name: "ORGANIZER_NO_SHOW";
        readonly value: "organizer_no_show";
        readonly labelKey: "tournaments.cancellation.organizerNoShow";
    };
    readonly BELOW_MINIMUM: {
        readonly name: "BELOW_MINIMUM";
        readonly value: "below_minimum";
        readonly labelKey: "tournaments.cancellation.belowMinimum";
    };
    readonly ORGANIZER: {
        readonly name: "ORGANIZER";
        readonly value: "cancelled";
        readonly labelKey: "tournaments.cancellation.organizer";
    };
};
export type TournamentCancellationReason = (typeof TournamentCancellationReason)[keyof typeof TournamentCancellationReason]["value"];
//# sourceMappingURL=TournamentCancellationReason.d.ts.map
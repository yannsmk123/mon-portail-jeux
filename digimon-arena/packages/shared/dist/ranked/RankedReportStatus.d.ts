export declare const RankedReportStatus: {
    readonly PENDING: {
        readonly name: "PENDING";
        readonly value: "pending";
        readonly isRuling: false;
        readonly voidsGame: false;
    };
    readonly CONFIRMED: {
        readonly name: "CONFIRMED";
        readonly value: "confirmed";
        readonly isRuling: true;
        readonly voidsGame: true;
    };
    readonly REJECTED: {
        readonly name: "REJECTED";
        readonly value: "rejected";
        readonly isRuling: true;
        readonly voidsGame: false;
    };
};
type RankedReportStatusEntry = (typeof RankedReportStatus)[keyof typeof RankedReportStatus];
type RankedReportRulingEntry = Extract<RankedReportStatusEntry, {
    readonly isRuling: true;
}>;
export type RankedReportStatus = RankedReportStatusEntry["value"];
export type RankedReportRuling = RankedReportRulingEntry["value"];
export declare const RANKED_REPORT_RULINGS: readonly RankedReportRuling[];
export {};
//# sourceMappingURL=RankedReportStatus.d.ts.map
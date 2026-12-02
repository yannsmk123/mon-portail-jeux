export const RankedReportStatus = {
    PENDING: { name: "PENDING", value: "pending", isRuling: false, voidsGame: false },
    CONFIRMED: { name: "CONFIRMED", value: "confirmed", isRuling: true, voidsGame: true },
    REJECTED: { name: "REJECTED", value: "rejected", isRuling: true, voidsGame: false },
};
export const RANKED_REPORT_RULINGS = Object.values(RankedReportStatus)
    .filter((entry) => entry.isRuling)
    .map(({ value }) => value);
//# sourceMappingURL=RankedReportStatus.js.map
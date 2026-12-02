import { RANKED_REPORT_RULINGS } from "#shared/ranked/RankedReportStatus";
export function isRankedReportRuling(value) {
    return typeof value === "string" && RANKED_REPORT_RULINGS.some((ruling) => ruling === value);
}
//# sourceMappingURL=isRankedReportRuling.js.map
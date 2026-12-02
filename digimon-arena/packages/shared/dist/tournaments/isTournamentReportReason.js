import { TournamentReportReason } from "#shared/tournaments/TournamentReportReason";
export function isTournamentReportReason(value) {
    return typeof value === "string" && Object.values(TournamentReportReason).some((reason) => reason.value === value);
}
//# sourceMappingURL=isTournamentReportReason.js.map
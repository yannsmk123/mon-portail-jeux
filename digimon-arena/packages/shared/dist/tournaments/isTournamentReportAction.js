import { TournamentReportAction } from "#shared/tournaments/TournamentReportAction";
export function isTournamentReportAction(value) {
    return typeof value === "string" && Object.values(TournamentReportAction).some((action) => action.value === value);
}
//# sourceMappingURL=isTournamentReportAction.js.map
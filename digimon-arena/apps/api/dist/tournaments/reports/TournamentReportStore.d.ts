import type { AccountStore } from "#api/accounts/AccountStore";
import type { TournamentReport } from "@aegis/shared/tournaments/TournamentReport";
import type { TournamentReportAction } from "@aegis/shared/tournaments/TournamentReportAction";
import type { TournamentReportInput } from "@aegis/shared/tournaments/TournamentReportInput";
export type TournamentReportTarget = {
    id: string;
    name: string;
    createdBy: string;
};
type RecordReportParams = {
    reporterAccountId: string;
    tournament: TournamentReportTarget;
    input: TournamentReportInput;
    at?: number;
};
type ResolveReportsParams = {
    tournamentId: string;
    action: TournamentReportAction;
    adminAccountId: string;
    at?: number;
};
type OpenReport = {
    id: number;
    tournamentId: string;
};
export declare class TournamentReportStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    findReportTarget(tournamentId: string): Promise<TournamentReportTarget | undefined>;
    recordReport({ reporterAccountId, tournament, input, at }: RecordReportParams): Promise<void>;
    findOpenReport(reportId: number): Promise<OpenReport | undefined>;
    listOpenReports(): Promise<TournamentReport[]>;
    resolveReports({ tournamentId, action, adminAccountId, at, }: ResolveReportsParams): Promise<number>;
}
export {};
//# sourceMappingURL=TournamentReportStore.d.ts.map
import type { ClientErrorReport } from "@aegis/shared/clientErrors/ClientErrorReport";
export type ClientErrorReportFailure = "invalid_body" | "invalid_kind" | "invalid_message" | "invalid_stack" | "invalid_signature" | "invalid_release" | "invalid_route" | "invalid_room_id" | "invalid_match_id" | "invalid_user_agent" | "invalid_occurred_at";
export type ParsedClientErrorReport = {
    report: ClientErrorReport;
} | {
    error: ClientErrorReportFailure;
};
export declare function parseClientErrorReport(body: unknown): ParsedClientErrorReport;
//# sourceMappingURL=parseClientErrorReport.d.ts.map
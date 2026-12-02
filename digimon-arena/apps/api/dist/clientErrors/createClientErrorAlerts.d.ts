import type { ClientErrorReport } from "@aegis/shared/clientErrors/ClientErrorReport";
export type ClientErrorAlerts = {
    notify: (report: ClientErrorReport) => void;
    flush: () => Promise<void>;
};
type CreateClientErrorAlertsParams = {
    deliver: (content: string) => Promise<void>;
    reportFailure: (error: unknown) => void;
    maxTrackedSignatures?: number;
};
export declare function createClientErrorAlerts({ deliver, reportFailure, maxTrackedSignatures, }: CreateClientErrorAlertsParams): ClientErrorAlerts;
export {};
//# sourceMappingURL=createClientErrorAlerts.d.ts.map
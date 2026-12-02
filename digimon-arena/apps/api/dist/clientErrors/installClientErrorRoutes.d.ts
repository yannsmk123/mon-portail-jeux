import { type Express, type Request } from "express";
import type { ClientErrorReport } from "@aegis/shared/clientErrors/ClientErrorReport";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { ClientErrorAlerts } from "#api/clientErrors/createClientErrorAlerts";
import { type TokenBucketOptions } from "#api/http/rateLimit";
export declare const CLIENT_ERROR_EVENT = "client_error";
export type ClientErrorLogRecord = ClientErrorReport & {
    accountId?: string;
    serverRevision: string;
};
type InstallClientErrorRoutesParams = {
    app: Express;
    session: (req: Request) => Promise<AuthSession | undefined>;
    alerts?: ClientErrorAlerts;
    record?: (record: ClientErrorLogRecord) => void;
    rateLimit?: TokenBucketOptions;
};
export declare function installClientErrorRoutes({ app, session, alerts, record, rateLimit, }: InstallClientErrorRoutesParams): void;
export {};
//# sourceMappingURL=installClientErrorRoutes.d.ts.map
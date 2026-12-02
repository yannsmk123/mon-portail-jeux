export interface ErrorAlert {
    subject: string;
    body: string;
}
interface ErrorAlertOptions {
    deliver: (alert: ErrorAlert) => Promise<void>;
    now?: () => number;
    cooldownMs?: number;
    hourlyLimit?: number;
}
export declare function createErrorAlerts({ deliver, now, cooldownMs, hourlyLimit, }: ErrorAlertOptions): {
    report: (args: unknown[], line: string) => void;
    flush: () => Promise<void>;
};
export declare function resendDelivery(apiKey: string, from: string, to: string): ({ subject, body }: ErrorAlert) => Promise<void>;
export {};
//# sourceMappingURL=errorAlerts.d.ts.map
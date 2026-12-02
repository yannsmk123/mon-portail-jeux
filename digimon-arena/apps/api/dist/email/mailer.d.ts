export interface EmailMessage {
    to: string;
    subject: string;
    html: string;
}
export interface EmailProvider {
    name: string;
    dailyLimit: number;
    send: (message: EmailMessage) => Promise<void>;
}
export interface EmailQuota {
    reserveEmail: (provider: string, day: string, limit: number) => Promise<boolean>;
    exhaustEmail: (provider: string, day: string, limit: number) => Promise<void>;
}
export type Mailer = (message: EmailMessage) => Promise<void>;
export declare class EmailQuotaExceededError extends Error {
    constructor();
}
export declare class ProviderQuotaError extends Error {
}
export declare function createMailer({ providers, quota, now, }: {
    providers: readonly EmailProvider[];
    quota: EmailQuota;
    now?: () => number;
}): Mailer;
type Fetch = typeof globalThis.fetch;
export declare function resendProvider({ apiKey, from, dailyLimit, fetch, }: {
    apiKey: string;
    from: string;
    dailyLimit: number;
    fetch?: Fetch;
}): EmailProvider;
export declare function brevoProvider({ apiKey, from, dailyLimit, fetch, }: {
    apiKey: string;
    from: string;
    dailyLimit: number;
    fetch?: Fetch;
}): EmailProvider;
export declare function parseAddress(value: string): {
    name?: string;
    email: string;
};
export declare function mailerFromEnv(quota: EmailQuota, env?: NodeJS.ProcessEnv): Mailer | undefined;
export {};
//# sourceMappingURL=mailer.d.ts.map
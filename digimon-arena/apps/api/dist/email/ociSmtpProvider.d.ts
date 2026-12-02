import { type EmailMessage, type EmailProvider } from "#api/email/mailer";
type SmtpTransport = {
    sendMail: (message: EmailMessage & {
        from: string;
    }) => Promise<unknown>;
};
export declare function ociSmtpProvider({ host, user, password, from, dailyLimit, transport, }: {
    host: string;
    user: string;
    password: string;
    from: string;
    dailyLimit: number;
    transport?: SmtpTransport;
}): EmailProvider;
export {};
//# sourceMappingURL=ociSmtpProvider.d.ts.map
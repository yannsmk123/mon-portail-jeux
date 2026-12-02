import type { Mailer } from "#api/email/mailer";
type Params = {
    env?: NodeJS.ProcessEnv;
};
export declare function createDevelopmentMailer({ env }?: Params): Mailer | undefined;
export {};
//# sourceMappingURL=createDevelopmentMailer.d.ts.map
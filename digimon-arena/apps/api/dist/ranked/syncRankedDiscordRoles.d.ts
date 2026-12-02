import type { AccountStore } from "#api/accounts/AccountStore";
type Params = {
    accounts: AccountStore;
    env?: NodeJS.ProcessEnv;
    fetcher?: typeof fetch;
    now?: number;
};
export declare function syncRankedDiscordRoles({ accounts, env, fetcher, now, }: Params): Promise<void>;
export {};
//# sourceMappingURL=syncRankedDiscordRoles.d.ts.map
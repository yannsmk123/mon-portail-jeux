import type { DiscordRestClient } from "#api/tournaments/discord/DiscordRestClient";
type Params = {
    token: string;
    fetcher?: typeof fetch;
};
export declare function createDiscordRestClient({ token, fetcher }: Params): DiscordRestClient;
export {};
//# sourceMappingURL=createDiscordRestClient.d.ts.map
type PostDiscordWebhookParams = {
    url: string;
    content: string;
    fetcher?: typeof fetch;
};
export declare function postDiscordWebhook({ url, content, fetcher }: PostDiscordWebhookParams): Promise<void>;
export {};
//# sourceMappingURL=postDiscordWebhook.d.ts.map
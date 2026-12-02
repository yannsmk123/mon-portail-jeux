import type { DiscordMessage } from "#api/tournaments/discord/DiscordRestClient";
type Params = {
    name: string;
    description: string;
    link: string;
    format: string;
    startsAt: number;
    maxPlayers: number;
    registeredCount: number;
    bestOf: number;
};
export declare function formatTournamentAnnouncement(params: Params): DiscordMessage;
export {};
//# sourceMappingURL=formatTournamentAnnouncement.d.ts.map
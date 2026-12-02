import type { DiscordMessage } from "#api/tournaments/discord/DiscordRestClient";
import type { TournamentRoundPairing } from "#api/tournaments/discord/TournamentRoundPairing";
type Params = {
    title: string;
    link: string;
    pairings: readonly TournamentRoundPairing[];
};
export declare function formatTournamentRound({ title, link, pairings }: Params): DiscordMessage[];
export {};
//# sourceMappingURL=formatTournamentRound.d.ts.map
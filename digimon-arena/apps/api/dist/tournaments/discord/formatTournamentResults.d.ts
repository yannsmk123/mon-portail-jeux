import type { DiscordMessage } from "#api/tournaments/discord/DiscordRestClient";
import type { TournamentPlacement } from "#api/tournaments/discord/TournamentPlacement";
type Params = {
    name: string;
    link: string;
    placements: readonly TournamentPlacement[];
};
export declare function formatTournamentResults({ name, link, placements }: Params): DiscordMessage[];
export {};
//# sourceMappingURL=formatTournamentResults.d.ts.map
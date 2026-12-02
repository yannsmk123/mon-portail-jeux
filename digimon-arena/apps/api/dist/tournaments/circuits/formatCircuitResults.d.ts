import type { TournamentCircuitStanding } from "@aegis/shared/tournaments/circuits/TournamentCircuitContracts";
import type { DiscordMessage } from "#api/tournaments/discord/DiscordRestClient";
type Params = {
    name: string;
    link: string;
    standings: readonly TournamentCircuitStanding[];
};
export declare function formatCircuitResults({ name, link, standings }: Params): DiscordMessage[];
export {};
//# sourceMappingURL=formatCircuitResults.d.ts.map
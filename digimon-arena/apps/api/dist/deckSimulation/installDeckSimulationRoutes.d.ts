import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { MatchupSimulator } from "#api/deckSimulation/MatchupSimulator";
import type { CommunityMatchupDecks } from "#api/deckSimulation/CommunityMatchupDecks";
import type { DeckMatchupResultStore } from "#api/deckSimulation/DeckMatchupResultStore";
type Params = {
    app: Express;
    simulator: MatchupSimulator;
    communityDecks: CommunityMatchupDecks;
    results: Pick<DeckMatchupResultStore, "latest">;
    owner?: string;
    session: (req: Request) => Promise<AuthSession | undefined>;
};
export declare function installDeckSimulationRoutes({ app, simulator, communityDecks, results, owner, session }: Params): void;
export {};
//# sourceMappingURL=installDeckSimulationRoutes.d.ts.map
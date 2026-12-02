import type { CommunityMatchupDecks } from "#api/deckSimulation/CommunityMatchupDecks";
import type { MatchupRequest } from "#api/deckSimulation/MatchupRequest";
import type { MatchupRequestDraft } from "#api/deckSimulation/MatchupRequestDraft";
type Params = {
    draft: MatchupRequestDraft;
    communityDecks: CommunityMatchupDecks;
};
export declare function resolveMatchupRequest(params: Params): Promise<MatchupRequest>;
export {};
//# sourceMappingURL=resolveMatchupRequest.d.ts.map
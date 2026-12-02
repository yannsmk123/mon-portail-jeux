import type { Decklist } from "#api/engine/setup";
import type { MatchupGameOutcome } from "#api/deckSimulation/MatchupGameOutcome";
type Params = {
    deck: Decklist;
    opponent: Decklist;
    seed: number;
    playerFirst: boolean;
    recordReplay: boolean;
    signal?: AbortSignal;
};
export declare function runMatchupGame({ deck, opponent, seed, playerFirst, recordReplay, signal, }: Params): Promise<MatchupGameOutcome>;
export {};
//# sourceMappingURL=runMatchupGame.d.ts.map
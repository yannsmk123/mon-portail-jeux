import type { MatchupGameOutcome } from "#api/deckSimulation/MatchupGameOutcome";
import type { MatchupJobTask } from "#api/deckSimulation/MatchupJobTask";
import type { MatchupJobEnd } from "#api/deckSimulation/MatchupWorkerMessage";
type PlayedGame = {
    index: number;
    opponentIndex: number;
    playerFirst: boolean;
    outcome: MatchupGameOutcome;
    replayFile?: Uint8Array;
};
type Params = {
    task: MatchupJobTask;
    signal: AbortSignal;
    now?: () => number;
    onGame: (game: PlayedGame) => void;
};
export declare function runMatchupJob({ task, signal, now, onGame }: Params): Promise<MatchupJobEnd>;
export {};
//# sourceMappingURL=runMatchupJob.d.ts.map
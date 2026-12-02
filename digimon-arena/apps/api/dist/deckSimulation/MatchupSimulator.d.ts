import type { MatchupJob } from "@aegis/shared/deckSimulation/MatchupJob";
import type { FinishedMatchup } from "#api/deckSimulation/FinishedMatchup";
import { MATCHUP_LIMITS } from "#api/deckSimulation/MATCHUP_LIMITS";
import type { MatchupRequest } from "#api/deckSimulation/MatchupRequest";
import type { MatchupWorkerHandle } from "#api/deckSimulation/MatchupWorkerHandle";
type Options = {
    spawnWorker?: () => MatchupWorkerHandle;
    isHostBusy?: () => boolean;
    now?: () => number;
    limits?: Partial<typeof MATCHUP_LIMITS>;
    onFinished?: (finished: FinishedMatchup) => void;
};
export declare class MatchupSimulator {
    #private;
    constructor({ spawnWorker, isHostBusy, now, limits, onFinished, }?: Options);
    start({ accountId, request }: {
        accountId: string;
        request: MatchupRequest;
    }): MatchupJob;
    get({ accountId, jobId }: {
        accountId: string;
        jobId: string;
    }): MatchupJob | undefined;
    replay({ accountId, jobId, index }: {
        accountId: string;
        jobId: string;
        index: number;
    }): Uint8Array | undefined;
    cancel({ accountId, jobId }: {
        accountId: string;
        jobId: string;
    }): MatchupJob | undefined;
    close(): void;
}
export {};
//# sourceMappingURL=MatchupSimulator.d.ts.map
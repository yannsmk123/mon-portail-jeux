import type { ReplayRecord } from "#api/replays/inputs/types";
type Params = {
    record: ReplayRecord;
    repetitions: number;
    rootLimit: number;
};
type ContinuationSample = {
    restored: boolean;
    repetition: number;
    durationMs: number;
    reward: number;
    reason: string;
    turn: number;
    failures: string[];
};
export declare function runSnapshotReplayBenchmark({ record, repetitions, rootLimit }: Params): Promise<{
    schemaVersion: number;
    mode: string;
    nodeVersion: string;
    replaySha256: string;
    seed: number;
    matchId: string;
    equivalent: boolean;
    repetitions: number;
    speedup: number;
    targetSpeedup: number;
    restorationTargetMet: boolean;
    simulationSpeedup: number;
    simulationEquivalent: boolean;
    simulationTargetMet: boolean;
    targetMet: boolean;
    roots: {
        engineFingerprint: any;
        inputIndex: number;
        captureMs: number;
        replayMs: number;
        restoreMs: number;
        speedup: number;
        samples: {
            restored: boolean;
            repetition: number;
            durationMs: number;
        }[];
    }[];
    simulationRoots: {
        inputIndex: number;
        sampleSeed: number;
        replaySimulationMs: number;
        snapshotSimulationMs: number;
        speedup: number;
        samples: ContinuationSample[];
    }[];
}>;
export {};
//# sourceMappingURL=runSnapshotReplayBenchmark.d.ts.map
import type { CapturedSearchRootDigest } from "#api/bot/search/CapturedSearchRootDigest";
type Params = {
    taskDirectory: string;
    simulations: number;
    candidateLimit: number;
    repetitions: number;
    referenceDigests?: readonly CapturedSearchRootDigest[];
};
export declare function runCapturedSearchRootsBenchmark({ taskDirectory, simulations, candidateLimit, repetitions, referenceDigests, }: Params): Promise<{
    schemaVersion: number;
    mode: string;
    nodeVersion: string;
    roots: number;
    simulations: number;
    candidateLimit: number;
    repetitions: number;
    rolloutsPerRepetition: number;
    medianMsPerRollout: number;
    medianCpuMsPerRollout: number;
    medianPhasesMsPerRollout: {
        restore: number;
        determinize: number;
        continuation: number;
        leaf: number;
    };
    equivalentToReference?: boolean | undefined;
    differingRoots?: string[] | undefined;
    samples: {
        repetition: number;
        rollouts: number;
        msPerRollout: number;
        cpuMsPerRollout: number;
        phasesMsPerRollout: {
            restore: number;
            determinize: number;
            continuation: number;
            leaf: number;
        };
    }[];
    digests: CapturedSearchRootDigest[] | undefined;
}>;
export {};
//# sourceMappingURL=runCapturedSearchRootsBenchmark.d.ts.map
export declare const MATCHUP_LIMITS: {
    readonly activeJobsPerAccount: 1;
    readonly queuedJobs: 2;
    readonly workerHeapMb: 512;
    readonly timeBudgetMs: 120000;
    readonly hungWorkerGraceMs: 15000;
    readonly queuedJobTimeoutMs: 180000;
    readonly sampleReplays: 3;
    readonly finishedJobTtlMs: number;
    readonly idleWorkerMs: 60000;
    readonly busyHostRetryMs: 1000;
    readonly busyHostLoadPerCore: 1.5;
    readonly spareCores: 1;
    readonly maxThrottledShare: 0.25;
    readonly minCpuSampleWindowMs: 1000;
    readonly maxCpuSampleWindowMs: 10000;
    readonly startsPerAccount: {
        readonly capacity: 6;
        readonly refillMs: number;
    };
};
//# sourceMappingURL=MATCHUP_LIMITS.d.ts.map
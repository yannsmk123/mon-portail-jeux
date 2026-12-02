import type { SearchReport } from "#api/bot/evolution/mcts";
type SampleResult = {
    reward: number;
    valid: boolean;
    reason?: string;
};
type Params = {
    priors: readonly number[];
    candidateLimit: number;
    simulations: number;
    maxDurationMs: number;
    signal?: AbortSignal;
    simulate: (params: {
        action: number;
        sample: number;
    }) => Promise<SampleResult>;
};
export declare function searchPairedRoot({ priors, candidateLimit, simulations, maxDurationMs, signal, simulate, }: Params): Promise<{
    action: number;
    report: SearchReport;
}>;
export {};
//# sourceMappingURL=searchPairedRoot.d.ts.map
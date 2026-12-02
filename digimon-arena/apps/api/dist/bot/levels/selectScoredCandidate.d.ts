type ScoredCandidate<T> = {
    candidate: T;
    score: number;
    lethal?: boolean;
    forced?: boolean;
};
type Params<T> = {
    candidates: readonly ScoredCandidate<T>[];
    temperature: number;
    topK: number;
    random: () => number;
    passThreshold?: number;
};
export declare function selectScoredCandidate<T>({ candidates, temperature, topK, random, passThreshold, }: Params<T>): T | undefined;
export {};
//# sourceMappingURL=selectScoredCandidate.d.ts.map
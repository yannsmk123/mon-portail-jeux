import type { RandomSnapshot } from "#api/engine/random/RandomSnapshot";
type Params = {
    seed: number;
    randomKey?: string;
};
type RestoreParams = {
    snapshot: RandomSnapshot;
    randomKey?: string;
};
export declare class SeededRandom {
    #private;
    constructor({ seed, randomKey }: Params);
    next(): number;
    snapshot(): RandomSnapshot;
    static restore({ snapshot, randomKey }: RestoreParams): SeededRandom;
}
export {};
//# sourceMappingURL=SeededRandom.d.ts.map
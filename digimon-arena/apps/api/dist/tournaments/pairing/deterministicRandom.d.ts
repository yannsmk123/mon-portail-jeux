export declare function hashSeed(seed: string): number;
export type DeterministicRandom = () => number;
export declare function createDeterministicRandom(seed: string): DeterministicRandom;
export declare function shuffle<T>(items: readonly T[], random: DeterministicRandom): T[];
//# sourceMappingURL=deterministicRandom.d.ts.map
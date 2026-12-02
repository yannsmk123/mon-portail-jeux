import type { BotWeights } from "#api/bot/profiles";
export type WeightScales = Readonly<Partial<Record<keyof BotWeights, number>>>;
type Params = {
    weights: BotWeights;
    scales: WeightScales;
};
export declare function weakenWeights({ weights, scales }: Params): BotWeights;
export {};
//# sourceMappingURL=weakenWeights.d.ts.map
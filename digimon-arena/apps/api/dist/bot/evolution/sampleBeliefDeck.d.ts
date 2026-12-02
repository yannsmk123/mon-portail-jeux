import type { BeliefDeck } from "#api/bot/evolution/BeliefDeck";
type Params = {
    catalog: readonly BeliefDeck[];
    observedMainCards: readonly string[];
    observedEggCards: readonly string[];
    seenMainCards?: readonly string[];
    seenEggCards?: readonly string[];
    mainCardCount: number;
    eggCardCount: number;
    seed: number;
};
type SampledBeliefDeck = {
    id: string;
    archetype: string;
    mainDeck: string[];
    eggDeck: string[];
};
export declare function sampleBeliefDeck({ catalog, observedMainCards, observedEggCards, seenMainCards, seenEggCards, mainCardCount, eggCardCount, seed, }: Params): SampledBeliefDeck;
export {};
//# sourceMappingURL=sampleBeliefDeck.d.ts.map
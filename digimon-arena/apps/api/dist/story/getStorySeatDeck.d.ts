import type { ScenarioFixture } from "#api/engine/scenario/types";
type Params = {
    fixture: ScenarioFixture;
    seat: 0 | 1;
};
export declare function getStorySeatDeck({ fixture, seat }: Params): {
    mainDeck: string[];
    eggDeck: string[];
};
export {};
//# sourceMappingURL=getStorySeatDeck.d.ts.map
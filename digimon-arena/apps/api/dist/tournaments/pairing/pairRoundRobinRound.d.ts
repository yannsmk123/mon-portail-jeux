import type { SwissBye, SwissPairing } from "#api/tournaments/pairing/pairSwissRound";
type Params = {
    seating: readonly string[];
    activeIds: ReadonlySet<string>;
    roundNumber: number;
};
export type RoundRobinRound = {
    pairings: SwissPairing[];
    byes: SwissBye[];
};
export declare function pairRoundRobinRound({ seating, activeIds, roundNumber }: Params): RoundRobinRound;
export {};
//# sourceMappingURL=pairRoundRobinRound.d.ts.map
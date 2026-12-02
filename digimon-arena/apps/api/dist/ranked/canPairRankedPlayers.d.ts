type Entry = {
    rating: number;
    queuedAt: number;
    region: string | null;
    format: string;
    slot: string;
};
type Params = {
    first: Entry;
    second: Entry;
    now: number;
};
export declare function canPairRankedPlayers({ first, second, now }: Params): boolean;
export {};
//# sourceMappingURL=canPairRankedPlayers.d.ts.map
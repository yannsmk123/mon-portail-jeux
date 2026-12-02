import type { ReplayRecord } from "#api/replays/inputs/types";
type Params = {
    replay: ReplayRecord;
};
export declare function measureStyle({ replay }: Params): Promise<{
    gameLengthTurns: number;
    seats: [import("#api/bot/style/measureStyleEvents").SeatStyleMetrics, import("#api/bot/style/measureStyleEvents").SeatStyleMetrics];
}>;
export {};
//# sourceMappingURL=measureStyle.d.ts.map
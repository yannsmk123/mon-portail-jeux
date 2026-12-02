import type { ServerEvent } from "@aegis/shared/protocol/events";
export type SeatStyleMetrics = {
    turns: number;
    securityAttacks: number;
    securityAttacksPerTurn: number;
    memoryPassed: number;
    memoryPassedPerTurn: number;
    blocksDeclared: number;
};
type Params = {
    events: readonly ServerEvent[];
};
export declare function measureStyleEvents({ events }: Params): {
    gameLengthTurns: number;
    seats: [SeatStyleMetrics, SeatStyleMetrics];
};
export {};
//# sourceMappingURL=measureStyleEvents.d.ts.map
type Params = {
    now: number;
    turn: number;
    safe: boolean;
};
export declare class RankedRoundClock {
    private readonly deadline;
    private overtimeTurn;
    constructor(startedAt: number);
    getDeadline(): number;
    getOvertimeTurn(): number | undefined;
    shouldDrawBeforeTurn({ now, turn }: Omit<Params, "safe">): boolean;
    shouldDraw({ now, turn, safe }: Params): boolean;
}
export {};
//# sourceMappingURL=RankedRoundClock.d.ts.map
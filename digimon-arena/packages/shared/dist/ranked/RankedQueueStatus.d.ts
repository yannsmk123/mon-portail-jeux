export declare const RankedQueueStatus: {
    readonly IDLE: {
        readonly name: "IDLE";
        readonly value: "idle";
    };
    readonly WAITING: {
        readonly name: "WAITING";
        readonly value: "waiting";
    };
    readonly RESERVED: {
        readonly name: "RESERVED";
        readonly value: "reserved";
    };
    readonly PLAYING: {
        readonly name: "PLAYING";
        readonly value: "playing";
    };
    readonly FINISHED: {
        readonly name: "FINISHED";
        readonly value: "finished";
    };
    readonly VOID: {
        readonly name: "VOID";
        readonly value: "void";
    };
};
export type RankedQueueStatus = (typeof RankedQueueStatus)[keyof typeof RankedQueueStatus]["value"];
//# sourceMappingURL=RankedQueueStatus.d.ts.map
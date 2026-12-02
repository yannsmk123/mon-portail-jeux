export declare const MatchupJobStatus: {
    readonly QUEUED: {
        readonly name: "QUEUED";
        readonly value: "queued";
        readonly isFinished: false;
    };
    readonly RUNNING: {
        readonly name: "RUNNING";
        readonly value: "running";
        readonly isFinished: false;
    };
    readonly COMPLETED: {
        readonly name: "COMPLETED";
        readonly value: "completed";
        readonly isFinished: true;
    };
    readonly TIMED_OUT: {
        readonly name: "TIMED_OUT";
        readonly value: "timed-out";
        readonly isFinished: true;
    };
    readonly CANCELLED: {
        readonly name: "CANCELLED";
        readonly value: "cancelled";
        readonly isFinished: true;
    };
    readonly FAILED: {
        readonly name: "FAILED";
        readonly value: "failed";
        readonly isFinished: true;
    };
};
export type MatchupJobStatus = (typeof MatchupJobStatus)[keyof typeof MatchupJobStatus]["value"];
//# sourceMappingURL=MatchupJobStatus.d.ts.map
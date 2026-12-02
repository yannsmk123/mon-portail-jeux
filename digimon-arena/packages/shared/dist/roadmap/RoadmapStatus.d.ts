export declare const RoadmapStatus: {
    readonly PLANNED: {
        readonly name: "PLANNED";
        readonly value: "planned";
    };
    readonly IN_PROGRESS: {
        readonly name: "IN_PROGRESS";
        readonly value: "in_progress";
    };
    readonly UNDER_REVIEW: {
        readonly name: "UNDER_REVIEW";
        readonly value: "under_review";
    };
    readonly COMPLETED: {
        readonly name: "COMPLETED";
        readonly value: "completed";
    };
};
export type RoadmapStatus = (typeof RoadmapStatus)[keyof typeof RoadmapStatus]["value"];
export declare const ROADMAP_STATUSES: readonly RoadmapStatus[];
//# sourceMappingURL=RoadmapStatus.d.ts.map
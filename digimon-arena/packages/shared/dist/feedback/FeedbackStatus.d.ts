export declare const FeedbackStatus: {
    readonly NEW: {
        readonly name: "NEW";
        readonly value: "new";
        readonly isClosed: false;
    };
    readonly TRIAGED: {
        readonly name: "TRIAGED";
        readonly value: "triaged";
        readonly isClosed: false;
    };
    readonly IN_PROGRESS: {
        readonly name: "IN_PROGRESS";
        readonly value: "in_progress";
        readonly isClosed: false;
    };
    readonly RESOLVED: {
        readonly name: "RESOLVED";
        readonly value: "resolved";
        readonly isClosed: true;
    };
    readonly WONT_FIX: {
        readonly name: "WONT_FIX";
        readonly value: "wont_fix";
        readonly isClosed: true;
    };
    readonly DUPLICATE: {
        readonly name: "DUPLICATE";
        readonly value: "duplicate";
        readonly isClosed: true;
    };
};
type FeedbackStatusEntry = (typeof FeedbackStatus)[keyof typeof FeedbackStatus];
type ClosedFeedbackStatusEntry = Extract<FeedbackStatusEntry, {
    readonly isClosed: true;
}>;
export type FeedbackStatus = FeedbackStatusEntry["value"];
export type ClosedFeedbackStatus = ClosedFeedbackStatusEntry["value"];
export declare const FEEDBACK_STATUSES: readonly FeedbackStatus[];
export declare const CLOSED_FEEDBACK_STATUSES: readonly ClosedFeedbackStatus[];
export {};
//# sourceMappingURL=FeedbackStatus.d.ts.map
export const FeedbackStatus = {
    NEW: { name: "NEW", value: "new", isClosed: false },
    TRIAGED: { name: "TRIAGED", value: "triaged", isClosed: false },
    IN_PROGRESS: { name: "IN_PROGRESS", value: "in_progress", isClosed: false },
    RESOLVED: { name: "RESOLVED", value: "resolved", isClosed: true },
    WONT_FIX: { name: "WONT_FIX", value: "wont_fix", isClosed: true },
    DUPLICATE: { name: "DUPLICATE", value: "duplicate", isClosed: true },
};
export const FEEDBACK_STATUSES = Object.values(FeedbackStatus).map(({ value }) => value);
export const CLOSED_FEEDBACK_STATUSES = Object.values(FeedbackStatus)
    .filter((entry) => entry.isClosed)
    .map(({ value }) => value);
//# sourceMappingURL=FeedbackStatus.js.map
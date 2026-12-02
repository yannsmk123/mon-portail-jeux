import { FEEDBACK_STATUSES } from "#shared/feedback/FeedbackStatus";
export function isFeedbackStatus(value) {
    return typeof value === "string" && FEEDBACK_STATUSES.some((status) => status === value);
}
//# sourceMappingURL=isFeedbackStatus.js.map
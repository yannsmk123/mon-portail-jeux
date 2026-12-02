import { CLOSED_FEEDBACK_STATUSES, } from "#shared/feedback/FeedbackStatus";
export function isClosedFeedbackStatus(status) {
    return CLOSED_FEEDBACK_STATUSES.some((value) => value === status);
}
//# sourceMappingURL=isClosedFeedbackStatus.js.map
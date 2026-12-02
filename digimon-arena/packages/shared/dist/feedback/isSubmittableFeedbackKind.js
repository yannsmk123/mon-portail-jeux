import { SUBMITTABLE_FEEDBACK_KINDS } from "#shared/feedback/types";
export function isSubmittableFeedbackKind(value) {
    return typeof value === "string" && SUBMITTABLE_FEEDBACK_KINDS.some((kind) => kind === value);
}
//# sourceMappingURL=isSubmittableFeedbackKind.js.map
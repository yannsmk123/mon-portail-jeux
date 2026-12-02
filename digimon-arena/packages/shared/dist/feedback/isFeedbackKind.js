import { FEEDBACK_KINDS } from "#shared/feedback/types";
export function isFeedbackKind(value) {
    return typeof value === "string" && FEEDBACK_KINDS.some((kind) => kind === value);
}
//# sourceMappingURL=isFeedbackKind.js.map
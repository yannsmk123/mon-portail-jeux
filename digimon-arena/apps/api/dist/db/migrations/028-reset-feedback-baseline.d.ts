import type { Migration } from "../migrator.js";
/**
 * Starts feedback over for the triage release. The reports filed before it were mirrored to
 * GitHub (issues #5411–#5419 in production), which remains their record; keeping them here would
 * leave reports with no triage history and reporters who could never be notified about them.
 * Ids restart at 1 so the new numbering cannot be mistaken for the old one.
 */
export declare const resetFeedbackBaseline: Migration;
//# sourceMappingURL=028-reset-feedback-baseline.d.ts.map
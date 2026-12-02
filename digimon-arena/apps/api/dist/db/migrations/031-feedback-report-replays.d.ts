import type { Migration } from "../migrator.js";
/**
 * The private match replay copied out of the logs when a report is filed from inside a match. The
 * logs are pruned after 12 hours, so the report keeps its own copy; the record carries both decks
 * and every action, so it never leaves this table except through the admin download. Numbered 026
 * before the merge with main; `IF NOT EXISTS` lets a database that ran it under that id start.
 */
export declare const feedbackReportReplays: Migration;
//# sourceMappingURL=031-feedback-report-replays.d.ts.map
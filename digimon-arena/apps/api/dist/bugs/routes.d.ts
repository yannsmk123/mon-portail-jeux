import type { FeedbackStore } from "./FeedbackStore.js";
import type { Express, Request } from "express";
import type { AuthSession } from "../accounts/AccountStore.js";
import { type ReplayCapturer } from "./replayCapture.js";
import { type IssueTracker, type NewBugReport } from "./GitHubIssueTracker.js";
export type BugReportRouteDeps = {
    app: Express;
    store: FeedbackStore;
    /** Optional GitHub mirror; database storage is always enabled. */
    tracker?: IssueTracker;
    /** The session lookup the account routes already own, so there is one cookie reader. */
    session: (req: Request) => Promise<AuthSession | undefined>;
    /**
     * Copies the reported match's replay out of the logs; absent means reports are filed without one.
     * Only accepted reports (past the rate limit and validation) ever reach it.
     */
    replayCapture?: ReplayCapturer;
};
/** Public submissions persist before mirroring. Admins triage them; signed-in reporters follow their own. */
export declare function installBugReportRoutes({ app, store, tracker, session, replayCapture }: BugReportRouteDeps): void;
/** Why a submission was refused, in the vocabulary the client renders. */
export type BugReportFailure = "invalid_kind" | "empty_summary" | "summary_too_long" | "empty_description" | "description_too_long" | "opponent_deck_too_long" | "too_many_cards" | "unknown_card";
/**
 * The rules a report must satisfy before it becomes a public issue: a known kind, a summary and a
 * description within their length budgets, and card ids that name real cards.
 *
 * The client-carried context (revision, user agent) is trimmed rather than refused — a report is
 * worth filing even when a browser sends something odd.
 */
export declare function validate(body: unknown, reporterName?: string): NewBugReport | {
    error: BugReportFailure;
};
//# sourceMappingURL=routes.d.ts.map
import { FeedbackStatus } from "@aegis/shared/feedback/FeedbackStatus";
import { type FeedbackKind, type FeedbackReopenFailure, type FeedbackStatusChange, type FeedbackTriageFailure, type FeedbackTriageUpdate, type OwnFeedbackPage, type OwnFeedbackReport } from "@aegis/shared/feedback/types";
import type { AccountStore } from "#api/accounts/AccountStore";
import type { ReplayRecord } from "#api/replays/inputs/types";
import type { FiledBugReport, NewBugReport } from "#api/bugs/GitHubIssueTracker";
export type FeedbackRecord = {
    id: number;
    report: NewBugReport & {
        serverRevision?: string;
        publicVersion?: string;
    };
    createdAt: number;
    githubStatus: "pending" | "sent" | "failed" | "disabled";
    githubNumber: number | null;
    githubUrl: string | null;
    status: FeedbackStatus;
    finalReply: string | null;
    internalNote: string | null;
    duplicateOfId: number | null;
    revision: number;
    /** Only a signed-in reporter can be notified; anonymous reports stay silent. */
    hasReporterAccount: boolean;
    /** When the reporter said the answer did not solve it. */
    reopenedAt: number | null;
    /** An admin confirmed it as a real bug; a signed-in reporter earned a point for it. */
    confirmedBug: boolean;
    /** Whether a private replay of the reported match is stored with the report. */
    hasReplay: boolean;
    replayInputs: number | null;
};
export type FeedbackStoreOptions = {
    /** How long a saved replay is kept; defaults to {@link replayRetentionMs}. */
    replayRetentionMs?: number;
    now?: () => number;
};
export type FeedbackHistoryEntry = FeedbackStatusChange & {
    actorName: string | null;
};
export type FeedbackDetail = FeedbackRecord & {
    history: FeedbackHistoryEntry[];
    /** The reporter's points across all their reports; null for an anonymous report. */
    reporterConfirmedBugs: number | null;
};
export type FeedbackFilter = {
    status?: FeedbackStatus;
    /** Only reports their reporter reopened and that are still open. */
    reopened?: boolean;
    kind?: FeedbackKind;
    search?: string;
    before?: number;
};
export type FeedbackListPage = {
    items: FeedbackRecord[];
    nextBefore: number | null;
    counts: Record<FeedbackStatus, number>;
    reopenedCount: number;
};
export declare class FeedbackStore {
    private readonly accounts;
    private readonly replayRetentionMs;
    private readonly now;
    constructor(accounts: AccountStore, options?: FeedbackStoreOptions);
    save(report: NewBugReport, accountId: string | undefined, mirror: boolean): Promise<number>;
    recordMirror(id: number, issue?: FiledBugReport): Promise<void>;
    /** The admin inbox, newest first. Counts ignore the status filter so every chip stays meaningful. */
    list(filter?: FeedbackFilter): Promise<FeedbackListPage>;
    detail(id: number): Promise<FeedbackDetail | undefined>;
    /**
     * Applies an admin's triage edit. The status change, its history entry and the reporter's
     * notification commit together, so the reporter is never told about an edit that was rolled back.
     */
    triage(id: number, actorAccountId: string, update: FeedbackTriageUpdate, at?: number): Promise<FeedbackDetail | {
        error: Extract<FeedbackTriageFailure, "not_found" | "stale_revision" | "invalid_duplicate_target">;
    }>;
    /**
     * The reporter says the closing answer did not solve their problem. The report goes back to
     * triage with their comment in its history. Each report can be reopened this way once, within
     * the window after it closed.
     */
    reopen(accountId: string, id: number, comment: string, at?: number): Promise<OwnFeedbackReport | {
        error: Exclude<FeedbackReopenFailure, "empty_comment" | "comment_too_long">;
    }>;
    /** The reporter's own reports. A reply is shown only once the report is closed or was reopened. */
    listOwn(accountId: string, before?: number): Promise<OwnFeedbackPage>;
    readOwn(accountId: string, id: number): Promise<OwnFeedbackReport | undefined>;
    private readOwnWith;
    private readDetail;
    private histories;
    private transaction;
    /**
     * Keeps the replay of the reported match with the report. Expired replays are pruned here, at
     * save time: captures only happen for accepted, rate-limited reports, so this runs rarely and
     * needs no timer of its own.
     */
    saveReplay(reportId: number, record: ReplayRecord): Promise<void>;
    /** The stored replay of a report, or undefined when it has none (or it has expired). */
    replay(reportId: number): Promise<ReplayRecord | undefined>;
    /** Deletes replays older than the retention window; returns how many went. */
    pruneReplays(): Promise<number>;
}
//# sourceMappingURL=FeedbackStore.d.ts.map
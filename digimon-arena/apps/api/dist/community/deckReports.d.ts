import type { CommunityReportReason } from "@aegis/shared";
export declare const DECK_REPORT_LABEL = "deck-report";
export type NewDeckReport = {
    deckId: string;
    deckName: string;
    authorName: string;
    reason: CommunityReportReason;
    details?: string;
};
/** Where a deck report goes. The route depends on this so a test can report without a network. */
export type DeckReportTracker = {
    report(report: NewDeckReport): Promise<void>;
};
export type GitHubDeckReportTrackerOptions = {
    /** `owner/repo` — the repository the issues land in. */
    repository: string;
    token: string;
    /** Origin of the web client, for the link a moderator follows to the deck. */
    webUrl: string;
    fetch?: typeof globalThis.fetch;
};
/**
 * Files community deck reports as GitHub issues labelled `deck-report`, one issue per deck: a later
 * report on the same deck becomes a comment, so the comment count is the report count.
 *
 * The repository is public. The issue never names the reporter, and the deck name and author sit
 * in code spans so they read as quoted data, not as a statement by the project.
 */
export declare class GitHubDeckReportTracker implements DeckReportTracker {
    private readonly options;
    private readonly fetch;
    constructor(options: GitHubDeckReportTrackerOptions);
    /**
     * Shares the bug tracker's token and repository. Off unless DECK_REPORTS_GITHUB_ENABLED is
     * "true": reports are stored in Postgres either way, and this only adds a public copy.
     */
    static fromEnvironment(env?: NodeJS.ProcessEnv): GitHubDeckReportTracker | undefined;
    report(report: NewDeckReport): Promise<void>;
    private openIssueFor;
}
/** Short and free of player text, so the public issue list does not repeat an offensive name. */
export declare function deckReportTitle({ deckId }: NewDeckReport): string;
export declare function deckReportBody(report: NewDeckReport, webUrl: string): string;
export declare function deckReportComment({ reason, details }: NewDeckReport): string;
//# sourceMappingURL=deckReports.d.ts.map
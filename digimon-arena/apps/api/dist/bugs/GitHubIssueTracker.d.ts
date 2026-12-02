import { type FeedbackKind } from "@aegis/shared";
export declare const MAX_BUG_REPORT_CARDS = 20;
export declare const MAX_BUG_REPORT_SUMMARY = 120;
export declare const MAX_BUG_REPORT_DESCRIPTION = 4000;
export declare const MAX_BUG_REPORT_OPPONENT_DECK = 120;
export declare const GITHUB_API = "https://api.github.com";
/** What the reporter filled in, plus the context their client carried on its own. */
export type NewBugReport = {
    /** Absent when the reporter had no account; the issue then credits an anonymous player. */
    reporterName?: string;
    kind: FeedbackKind;
    summary: string;
    cardIds: readonly string[];
    description: string;
    opponentDeck?: string;
    /** Correlates the report with the server match log; absent outside a match. */
    matchId?: string;
    tournamentId?: string;
    clientRevision?: string;
    userAgent?: string;
};
/** What the reporter gets back: the issue their report became. */
export type FiledBugReport = {
    number: number;
    url: string;
};
/** Why a report filed from a match has no saved replay, in words safe for a public issue. */
export type ReplayFailure = "logs_not_found" | "timed_out" | "error" | "busy" | "too_large";
/**
 * What happened to the replay of the match a report was filed from. Only the outcome travels to
 * the tracker: the record itself (both decks, every action) stays private in the database.
 */
export type ReplayOutcome = {
    saved: true;
    reportId: number;
    inputCount: number;
} | {
    saved: false;
    reason: ReplayFailure;
};
/** Server-side facts about a report that are not part of what the reporter submitted. */
export type IssueContext = {
    /** Absent when no capture was attempted (no match ID, or capture is switched off). */
    replay?: ReplayOutcome;
};
/**
 * Where a bug report goes. The routes depend on this rather than on the GitHub client so a test can
 * file a report without a network or a token.
 */
export type IssueTracker = {
    file(report: NewBugReport, context?: IssueContext): Promise<FiledBugReport>;
};
export type GitHubIssueTrackerOptions = {
    /** `owner/repo` — the repository the issues land in. */
    repository: string;
    token: string;
    /** Labels every filed report carries, so player reports are one query away. */
    labels?: readonly string[];
    /** Stamped on every issue: which build served the reporter. */
    serverRevision?: string;
    /** Player-facing release identity, kept separate from the exact build revision. */
    publicVersion?: string;
    fetch?: typeof globalThis.fetch;
};
/**
 * Files player bug reports as issues on the project's GitHub repository.
 *
 * The repository is public, so the issue body carries the reporter's display name and nothing else
 * about their account: no email, no id, and no address for the anonymous ones. Every field the
 * reporter typed is neutralized before it goes in (see `neutralizeMarkdownRefs`) — otherwise a
 * report could mass-ping maintainers or cross-link unrelated issues just by containing an `@` or
 * a `#`.
 */
export declare class GitHubIssueTracker implements IssueTracker {
    private readonly options;
    private readonly fetch;
    constructor(options: GitHubIssueTrackerOptions);
    /**
     * Reads the tracker the environment configures, or undefined when this deployment has none — a
     * local run without a token still boots, and the route answers that reports are unavailable.
     */
    /** Off unless FEEDBACK_GITHUB_ENABLED is "true": the admin triage in Postgres is the record. */
    static fromEnvironment(env?: NodeJS.ProcessEnv): GitHubIssueTracker | undefined;
    file(report: NewBugReport, context?: IssueContext): Promise<FiledBugReport>;
}
/** GitHub writes are opt-in per feature; anything but an explicit "true" leaves them off. */
export declare function isEnabled(flag: string | undefined): boolean;
export declare function githubHeaders(token: string): Record<string, string>;
/** `BT1-010 +2 — the summary`, so a card bug is recognizable straight from the issue list. */
export declare function issueTitle({ summary, cardIds }: NewBugReport): string;
export declare function issueBody(report: NewBugReport, serverRevision?: string, publicVersion?: string, context?: IssueContext): string;
export declare function neutralizeMarkdownRefs(text: string): string;
//# sourceMappingURL=GitHubIssueTracker.d.ts.map
import { GITHUB_API, githubHeaders, isEnabled, neutralizeMarkdownRefs } from "../bugs/GitHubIssueTracker.js";
export const DECK_REPORT_LABEL = "deck-report";
const REASON_LABELS = {
    offensive_name: "Offensive name",
    inappropriate_content: "Inappropriate content",
    spam: "Spam",
    other: "Other",
};
// GitHub caps a page at 100. Open deck reports are expected to stay far below that; past it, a
// second report on an older deck opens a new issue instead of commenting, which is still triaged.
const OPEN_ISSUES_PAGE = 100;
/**
 * Files community deck reports as GitHub issues labelled `deck-report`, one issue per deck: a later
 * report on the same deck becomes a comment, so the comment count is the report count.
 *
 * The repository is public. The issue never names the reporter, and the deck name and author sit
 * in code spans so they read as quoted data, not as a statement by the project.
 */
export class GitHubDeckReportTracker {
    constructor(options) {
        this.options = options;
        this.fetch = options.fetch ?? globalThis.fetch;
    }
    /**
     * Shares the bug tracker's token and repository. Off unless DECK_REPORTS_GITHUB_ENABLED is
     * "true": reports are stored in Postgres either way, and this only adds a public copy.
     */
    static fromEnvironment(env = process.env) {
        if (!isEnabled(env.DECK_REPORTS_GITHUB_ENABLED))
            return undefined;
        const token = env.GITHUB_TOKEN;
        const repository = env.GITHUB_BUG_REPOSITORY;
        if (!token || !repository)
            return undefined;
        return new GitHubDeckReportTracker({ repository, token, webUrl: env.AEGIS_WEB_URL ?? "http://localhost:5173" });
    }
    async report(report) {
        const existing = await this.openIssueFor(report.deckId);
        const repository = `${GITHUB_API}/repos/${this.options.repository}`;
        const [url, payload] = existing === undefined
            ? [
                `${repository}/issues`,
                {
                    title: deckReportTitle(report),
                    body: deckReportBody(report, this.options.webUrl),
                    labels: [DECK_REPORT_LABEL],
                },
            ]
            : [`${repository}/issues/${existing}/comments`, { body: deckReportComment(report) }];
        const response = await this.fetch(url, {
            method: "POST",
            headers: githubHeaders(this.options.token),
            body: JSON.stringify(payload),
        });
        if (!response.ok)
            throw new Error(`GitHub refused the deck report: ${response.status} ${await response.text().catch(() => "")}`.trim());
    }
    async openIssueFor(deckId) {
        const response = await this.fetch(`${GITHUB_API}/repos/${this.options.repository}/issues?labels=${DECK_REPORT_LABEL}&state=open&per_page=${OPEN_ISSUES_PAGE}`, { headers: githubHeaders(this.options.token) });
        if (!response.ok)
            throw new Error(`GitHub refused to list deck reports: ${response.status}`);
        const issues = (await response.json());
        return issues.find((issue) => issue.body?.startsWith(deckMarker(deckId)))?.number;
    }
}
/** Short and free of player text, so the public issue list does not repeat an offensive name. */
export function deckReportTitle({ deckId }) {
    return `Community deck report · ${deckId.slice(0, 8)}`;
}
export function deckReportBody(report, webUrl) {
    return [
        deckMarker(report.deckId),
        `**Deck:** \`${inlineCode(report.deckName)}\` by \`${inlineCode(report.authorName)}\``,
        `**Link:** ${webUrl.replace(/\/$/, "")}/community/decks/${report.deckId}`,
        "",
        "### Reports",
        deckReportComment(report),
        "",
        "---",
        "Each later report on this deck is added as a comment. Open the link signed in as an admin to hide or restore the deck.",
    ].join("\n");
}
export function deckReportComment({ reason, details }) {
    const quoted = details ? `\n\n${quote(neutralizeMarkdownRefs(escapeHtml(details)))}` : "";
    return `**${REASON_LABELS[reason]}**${quoted}`;
}
// Hidden in the rendered issue; how a later report finds the issue this deck already has.
function deckMarker(deckId) {
    return `<!-- aegis-deck:${deckId} -->`;
}
// A reporter could otherwise plant another deck's marker and steer that deck's reports here.
function escapeHtml(text) {
    return text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function quote(text) {
    return text
        .split("\n")
        .map((line) => `> ${line}`)
        .join("\n");
}
/** Strips the one character that could break out of the code span this value is rendered inside. */
function inlineCode(value) {
    return value.replace(/`/g, "");
}

import type { CommunityDeckReport, CommunityReportInput, ReportedCommunityDeck } from "@aegis/shared";
import type { AccountStore } from "../accounts/AccountStore.js";
/**
 * Player reports against public decks, kept until a moderator handles them. Hiding a deck or
 * dismissing its reports closes them; a reporter's newer report on the same deck replaces their
 * open one, so the open count is a count of distinct reporters.
 */
export declare class DeckReportStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    record(reporterAccountId: string, deckId: string, input: CommunityReportInput, at?: number): Promise<void>;
    /** Decks with open reports or an owner's pending review request, most recent activity first. */
    queue(): Promise<ReportedCommunityDeck[]>;
    openReports(deckId: string): Promise<CommunityDeckReport[]>;
    /** Closes a deck's open reports; returns how many were open. */
    dismiss(deckId: string, at?: number): Promise<number>;
}
//# sourceMappingURL=DeckReportStore.d.ts.map
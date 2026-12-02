import type { DeckFormat } from "@aegis/shared/deckFormat";
import type { CommunityRandomResult } from "@aegis/shared/decks/CommunityRandomResult";
import { type CommunityDeck, type CommunityDeckPage, type CommunityLikeResult, type CommunityModerationInput, type CommunityPeriod, type CommunityPublicationStatus, type CommunityPublication, type CommunityPublishError, type CommunityReviewError, type CommunitySort } from "@aegis/shared";
import type { AccountStore } from "../accounts/AccountStore.js";
import type { CommunityMatchupDeck } from "#api/community/CommunityMatchupDeck";
export type CommunityDeckQuery = {
    sort: CommunitySort;
    period: CommunityPeriod;
    colors: string[];
    withGuide: boolean;
    search: string;
    page: number;
    viewerId?: string;
};
export type PublishResult = {
    ok: true;
    publication: CommunityPublication;
} | {
    ok: false;
    error: CommunityPublishError;
};
/** Why a like was refused, or the new state. Authors cannot like their own deck. */
export type LikeResult = {
    ok: true;
    like: CommunityLikeResult;
} | {
    ok: false;
    error: "deck_not_found" | "own_deck";
};
export type ReviewResult = {
    ok: true;
    publication: CommunityPublication;
} | {
    ok: false;
    error: CommunityReviewError;
};
export type DeckStatus = CommunityPublicationStatus | "unpublished";
/** What a report names, or why it was refused. Authors cannot report their own deck. */
export type ReportTarget = {
    ok: true;
    deck: {
        id: string;
        name: string;
        authorName: string;
    };
} | {
    ok: false;
    error: "deck_not_found" | "own_deck";
};
type UpdateGuideParams = {
    accountId: string;
    publicDeckId: string;
    guide: string | null;
};
type RequestReviewParams = {
    accountId: string;
    sourceDeckId: string;
    note: string | null;
};
/**
 * Public decks: publishing, browsing, likes and copies. Shares the AccountStore's pool and
 * migration run rather than opening its own.
 *
 * A published deck is a frozen copy of a saved deck. Publishing reads the saved deck from the
 * database, never from the request, so what goes public is exactly what the owner saved.
 */
export declare class CommunityDeckStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    publish(accountId: string, sourceDeckId: string): Promise<PublishResult>;
    requestReview({ accountId, sourceDeckId, note }: RequestReviewParams): Promise<ReviewResult>;
    /** Hides the deck from everyone. Its likes stay, so publishing it again restores them. */
    unpublish(accountId: string, sourceDeckId: string): Promise<boolean>;
    publications(accountId: string): Promise<CommunityPublication[]>;
    list(query: CommunityDeckQuery): Promise<CommunityDeckPage>;
    /** `includeHidden` is for moderators, who open a reported deck after it has been hidden. */
    deck(id: string, viewerId?: string, includeHidden?: boolean): Promise<CommunityDeck | undefined>;
    randomDeck({ format, betaAllowed, }: {
        format: DeckFormat;
        betaAllowed: boolean;
    }): Promise<CommunityRandomResult>;
    matchupOpponents({ format, deckIds, limit, }: {
        format: DeckFormat | undefined;
        deckIds: readonly string[] | undefined;
        limit: number;
    }): Promise<CommunityMatchupDeck[]>;
    updateGuide({ accountId, publicDeckId, guide }: UpdateGuideParams): Promise<boolean>;
    like(accountId: string, id: string): Promise<LikeResult>;
    unlike(accountId: string, id: string): Promise<LikeResult>;
    reportTarget(accountId: string, id: string): Promise<ReportTarget>;
    /**
     * `hide` covers an unpublished deck too, so its owner cannot bring it back by publishing again.
     * Undefined when no such deck exists.
     */
    moderate(id: string, input: CommunityModerationInput, at?: number): Promise<DeckStatus | undefined>;
    /** Counts one copy per account, so copying the same deck again does not inflate it. */
    recordCopy(accountId: string, id: string): Promise<boolean>;
    private setLike;
    private likedAmong;
    private transaction;
}
export declare function isUuid(value: string): boolean;
export {};
//# sourceMappingURL=CommunityDeckStore.d.ts.map
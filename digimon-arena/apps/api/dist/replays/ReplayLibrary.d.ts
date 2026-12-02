import { FriendReplayStore } from "#api/replays/FriendReplayStore";
import { ReplayAnnotationStore } from "#api/replays/annotations/ReplayAnnotationStore";
import { type DeckFormat } from "@aegis/shared/deckFormat";
import { type PublicReplayPage } from "@aegis/shared/replays/PublicReplay";
import { type ReplayDownloadMessage, type ReplayLibraryPage, type SavedReplay, type SharedReplay } from "@aegis/shared";
import type { AccountStore } from "../accounts/AccountStore.js";
export declare const DRIVE_FILE_ID: RegExp;
export declare const UUID: RegExp;
/** Rows the client never attached to a Drive file are only reachable from the match that made them. */
export declare const UNSAVED_RETENTION_MS: number;
export declare class ReplayLibraryError extends Error {
    readonly code: "sharing_disabled" | "drive_unavailable" | "too_large" | "invalid_cursor";
    constructor(code: ReplayLibraryError["code"]);
}
export type ReplayIndexContext = {
    format?: DeckFormat;
    playerAccountIds: readonly [string | null, string | null];
};
type PublicReplayQuery = {
    viewerId?: string;
    cursor?: string;
    limit?: number;
    format?: DeckFormat;
};
export interface DriveAccess {
    /** Google API key that reads files shared as "anyone with the link". Unset disables public sharing. */
    apiKey?: string;
    fetch?: typeof fetch;
}
export declare class ReplayLibrary {
    private readonly accounts;
    readonly friendFiles: FriendReplayStore;
    readonly annotations: ReplayAnnotationStore;
    private readonly apiKey?;
    private readonly fetch;
    constructor(accounts: AccountStore, drive?: DriveAccess);
    get sharing(): boolean;
    /** Idempotent per account, match and seat; the room is the only caller, so the summary is trusted. */
    record(accountId: string, message: Extract<ReplayDownloadMessage, {
        kind: "ready";
    }>, context?: ReplayIndexContext): Promise<string>;
    /**
     * Marks the caller's entry saved. Repeating the call is harmless; a different file id (the
     * player uploaded again) replaces the old one and makes the replay private, because the new
     * Drive file carries no public permission.
     */
    attachDrive(accountId: string, id: string, fileId: string): Promise<SavedReplay | undefined>;
    list(accountId: string, options?: {
        cursor?: string;
        limit?: number;
    }): Promise<ReplayLibraryPage>;
    listPublic({ viewerId, cursor, limit, format }?: PublicReplayQuery): Promise<PublicReplayPage>;
    /** The caller's saved replays among the given matches, for the profile's match history. */
    forMatches(accountId: string, matchIds: readonly string[]): Promise<SavedReplay[]>;
    setVisibility(accountId: string, id: string, visibility: SavedReplay["visibility"]): Promise<SavedReplay | undefined>;
    accessible(accountId: string | undefined, id: string): Promise<SharedReplay | undefined>;
    listForFriend({ accountId, friendId }: {
        accountId: string;
        friendId: string;
    }): Promise<SavedReplay[]>;
    /** Reads a public replay from Drive with the server's API key; owners download with their own token. */
    publicFile(id: string): Promise<Buffer | undefined>;
    private publicReplay;
    /** Removes only the index entry. The Drive file belongs to the player and stays unless they trash it. */
    remove(accountId: string, id: string): Promise<boolean>;
    cleanup(now?: number): Promise<number>;
}
export {};
//# sourceMappingURL=ReplayLibrary.d.ts.map
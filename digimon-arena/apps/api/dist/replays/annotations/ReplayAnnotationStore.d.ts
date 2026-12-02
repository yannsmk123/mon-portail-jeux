import type { AccountStore } from "#api/accounts/AccountStore";
import type { ReplayAnnotations } from "@aegis/shared/replays/annotations/ReplayAnnotations";
import type { ReplayMarker } from "@aegis/shared/replays/annotations/ReplayMarker";
import type { ReplayNote } from "@aegis/shared/replays/annotations/ReplayNote";
import type { SharedReplay } from "@aegis/shared/replays";
export declare const ANNOTATION_GRACE_MS: number;
type ReplayAccess = {
    accessible: (accountId: string | undefined, id: string) => Promise<SharedReplay | undefined>;
};
type MatchParams = {
    accountId: string;
    matchId: string;
};
type ListParams = {
    viewerId: string | undefined;
    matchId: string;
};
type MomentParams = {
    authorId: string;
    matchId: string;
    frameIndex: number;
    turn: number;
    now?: number;
};
type AddMarkerParams = MomentParams & {
    emoji: string;
};
type AddNoteParams = MomentParams & {
    text: string;
};
type UpdateNoteParams = {
    authorId: string;
    matchId: string;
    noteId: string;
    text: string;
    now?: number;
};
type RemoveParams = {
    authorId: string;
    matchId: string;
    id: string;
};
export type AddMarkerResult = {
    kind: "added";
    marker: ReplayMarker;
} | {
    kind: "limit_reached";
};
export type AddNoteResult = {
    kind: "added";
    note: ReplayNote;
} | {
    kind: "limit_reached";
};
export declare class ReplayAnnotationStore {
    private readonly accounts;
    private readonly replays;
    constructor(accounts: AccountStore, replays: ReplayAccess);
    canAnnotate({ accountId, matchId }: MatchParams): Promise<boolean>;
    list({ viewerId, matchId }: ListParams): Promise<ReplayAnnotations>;
    private listByAuthor;
    addMarker({ authorId, matchId, frameIndex, turn, emoji, now }: AddMarkerParams): Promise<AddMarkerResult>;
    addNote({ authorId, matchId, frameIndex, turn, text, now }: AddNoteParams): Promise<AddNoteResult>;
    updateNote({ authorId, matchId, noteId, text, now }: UpdateNoteParams): Promise<ReplayNote | undefined>;
    removeMarker({ authorId, matchId, id }: RemoveParams): Promise<boolean>;
    removeNote({ authorId, matchId, id }: RemoveParams): Promise<boolean>;
    cleanup(now?: number): Promise<number>;
}
export {};
//# sourceMappingURL=ReplayAnnotationStore.d.ts.map
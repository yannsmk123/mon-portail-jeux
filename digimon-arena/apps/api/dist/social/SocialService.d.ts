import type { Presence } from "colyseus";
import type { AccountStore } from "#api/accounts/AccountStore";
import type { MatchInvite } from "@aegis/shared/social/MatchInvite";
import type { SocialPresence } from "@aegis/shared/social/SocialPresence";
import { SocialStatus } from "@aegis/shared/social/SocialStatus";
import type { SocialEvent } from "@aegis/shared/protocol/social";
type PrivateRoomInfo = {
    hostAccountId?: string;
    waiting: boolean;
};
type SocialServiceParams = {
    accounts: AccountStore;
    presence: Presence;
    resolveRoom: (code: string) => Promise<PrivateRoomInfo | undefined>;
    now?: () => number;
    canWatch?: (params: {
        code: string;
        viewerId: string;
    }) => Promise<boolean>;
};
type WritePresenceParams = {
    accountId: string;
    connectionId: string;
    status: SocialStatus;
    roomCode?: string;
};
type DeletePresenceParams = {
    accountId: string;
    connectionId: string;
};
type InviteParams = {
    senderId: string;
    recipientId: string;
    roomCode: string;
};
type AnswerInviteParams = {
    accountId: string;
    inviteId: string;
    accept: boolean;
};
type VisiblePresenceParams = {
    viewerId: string;
    presence: SocialPresence;
};
export declare class SocialService {
    private readonly dependencies;
    private readonly now;
    constructor(dependencies: SocialServiceParams);
    get accounts(): AccountStore;
    get presence(): Presence;
    canInteract(accountId: string, otherId: string): Promise<boolean>;
    readPresence(accountId: string): Promise<SocialPresence>;
    writePresence({ accountId, connectionId, status, roomCode }: WritePresenceParams): Promise<void>;
    private readActiveLeases;
    deletePresence({ accountId, connectionId }: DeletePresenceParams): Promise<void>;
    snapshot(accountId: string, presenceByAccount?: Map<string, Promise<SocialPresence>>): Promise<Extract<SocialEvent, {
        kind: "friendsSnapshot";
    }>>;
    visiblePresence({ viewerId, presence }: VisiblePresenceParams): Promise<SocialPresence>;
    publishChanges(accountIds: readonly string[]): Promise<void>;
    publish({ accountId, event }: {
        accountId: string;
        event: SocialEvent;
    }): Promise<void>;
    invite({ senderId, recipientId, roomCode }: InviteParams): Promise<MatchInvite | undefined>;
    readInvites(accountId: string): Promise<MatchInvite[]>;
    answer({ accountId, inviteId, accept }: AnswerInviteParams): Promise<MatchInvite | undefined>;
    private isInviteRoomOpen;
    private publishPresence;
}
export {};
//# sourceMappingURL=SocialService.d.ts.map
import { Room, type Client } from "colyseus";
import { SocialService } from "#api/social/SocialService";
export declare class SocialRoom extends Room {
    maxClients: number;
    autoDispose: boolean;
    private service;
    private readonly accountByClient;
    private readonly subscriptions;
    private readonly lastSnapshotBySession;
    private readonly refreshLimit;
    private readonly messageLimit;
    private readonly limit;
    onCreate(): void;
    onAuth(_client: Client, options: {
        authTicket?: string;
    }): Promise<{
        accountId: string;
    } | false>;
    onJoin(client: Client): Promise<void>;
    onLeave(client: Client): Promise<void>;
    onDispose(): Promise<void>;
    protected createSocialService(): SocialService;
    private deliver;
    private unreadMessages;
    private sendSnapshot;
    private renewConnections;
    private reconcileSnapshots;
    private handleIntent;
}
//# sourceMappingURL=SocialRoom.d.ts.map
import type { AccountStore } from "#api/accounts/AccountStore";
import type { RoadmapDraft, RoadmapItem, RoadmapItemDetail } from "@aegis/shared/roadmap/roadmapTypes";
export declare class RoadmapStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    list(accountId?: string): Promise<RoadmapItem[]>;
    detail({ id, accountId }: {
        id: number;
        accountId?: string;
    }): Promise<RoadmapItemDetail | undefined>;
    itemForFeedback(feedbackId: number): Promise<RoadmapItemDetail | undefined>;
    support({ id, accountId, supported }: {
        id: number;
        accountId: string;
        supported: boolean;
    }): Promise<boolean>;
    create({ draft, sourceFeedbackId, }: {
        draft: RoadmapDraft;
        sourceFeedbackId?: number;
    }): Promise<RoadmapItemDetail | "source_not_found" | "already_published">;
    update({ id, draft }: {
        id: number;
        draft: RoadmapDraft;
    }): Promise<RoadmapItemDetail | undefined>;
    private supportedBy;
    remove(id: number): Promise<boolean>;
}
//# sourceMappingURL=RoadmapStore.d.ts.map
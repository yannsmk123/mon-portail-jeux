import type { StoryBattle } from "#shared/story/StoryBattle";
type Params = {
    battles: readonly StoryBattle[];
    campaignId: string;
};
export declare function filterStoryCampaignBattles({ battles, campaignId }: Params): readonly StoryBattle[];
export {};
//# sourceMappingURL=filterStoryCampaignBattles.d.ts.map
import { storyBattles } from "#shared/story/storyBattles";
import { filterStoryCampaignBattles } from "#shared/story/filterStoryCampaignBattles";
export function getStoryCampaignBattles({ campaignId }) {
    return filterStoryCampaignBattles({ battles: storyBattles, campaignId });
}
//# sourceMappingURL=getStoryCampaignBattles.js.map
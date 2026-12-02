import { filterStoryCampaignBattles } from "#shared/story/filterStoryCampaignBattles";
import { storyCampaignBattleLoaders } from "#shared/story/storyCampaignBattleLoaders";
export async function loadStoryCampaignBattles({ campaignId }) {
    const load = storyCampaignBattleLoaders[campaignId];
    return load ? filterStoryCampaignBattles({ battles: await load(), campaignId }) : [];
}
//# sourceMappingURL=loadStoryCampaignBattles.js.map
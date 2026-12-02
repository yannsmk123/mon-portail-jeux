export function isStoryCampaignComplete({ battles, completed }) {
    const required = battles.filter((battle) => !battle.isOptional);
    return (required.length > 0 &&
        required.every((battle) => {
            if (battle.completionGroup) {
                return required.some((alternative) => alternative.completionGroup === battle.completionGroup && completed.includes(alternative.id));
            }
            return completed.includes(battle.id);
        }));
}
//# sourceMappingURL=isStoryCampaignComplete.js.map
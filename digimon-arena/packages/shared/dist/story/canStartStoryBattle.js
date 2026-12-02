export function canStartStoryBattle({ battle, completed }) {
    const prerequisites = [...(battle.prerequisiteIds ?? [])];
    if (battle.prerequisiteId) {
        prerequisites.push(battle.prerequisiteId);
    }
    return battle.playable && prerequisites.every((id) => completed.includes(id));
}
//# sourceMappingURL=canStartStoryBattle.js.map
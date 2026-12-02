import { storyBattleAliases } from "#shared/story/storyBattleAliases";
export function normalizeStoryCompleted({ completed }) {
    return [...new Set(completed.map((id) => (Object.hasOwn(storyBattleAliases, id) ? storyBattleAliases[id] : id)))];
}
//# sourceMappingURL=normalizeStoryCompleted.js.map
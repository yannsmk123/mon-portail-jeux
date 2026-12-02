import { getDecisionEffectSummary } from "#api/engine/effects/interpreter/getDecisionEffectSummary";
const cache = new WeakMap();
export function getDecisionActionSummary({ action }) {
    const cached = cache.get(action);
    if (cached !== undefined) {
        return cached;
    }
    const summary = getDecisionEffectSummary({ actions: [action] });
    cache.set(action, summary);
    return summary;
}

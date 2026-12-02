import { getSingleHandCostBenefit } from "#api/engine/effects/interpreter/getSingleHandCostBenefit";
const cache = new WeakMap();
export function getSingleHandActionCostBenefit({ action, }) {
    if (cache.has(action)) {
        return cache.get(action) ?? undefined;
    }
    const benefit = getSingleHandCostBenefit({ actions: [action] });
    cache.set(action, benefit ?? null);
    return benefit;
}

import { getDecisionEffectSummary } from "#api/engine/effects/interpreter/getDecisionEffectSummary";
const cache = new WeakMap();
export function getSubTriggerDecisionSummary({ action }) {
    const cached = cache.get(action);
    if (cached !== undefined) {
        return cached;
    }
    const payment = {
        kind: "Draw",
        controller: "mine",
        amount: 0,
        ...(action.cost === undefined ? {} : { cost: action.cost }),
        ...(action.costOptions === undefined ? {} : { costOptions: action.costOptions }),
        ...(action.additionalCost === undefined ? {} : { additionalCost: action.additionalCost }),
        ...(action.additionalCosts === undefined ? {} : { additionalCosts: action.additionalCosts }),
    };
    const summary = getDecisionEffectSummary({ actions: [payment, ...action.actions] });
    cache.set(action, summary);
    return summary;
}

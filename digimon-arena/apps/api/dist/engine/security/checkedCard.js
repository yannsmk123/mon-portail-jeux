const checking = new WeakMap();
/** Keep exact-card access for Security and "that checked card" effects, without counting it in security. */
export async function withCheckedCard(state, entry, resolve) {
    let cards = checking.get(state);
    if (cards === undefined) {
        cards = new Map();
        checking.set(state, cards);
    }
    cards.set(entry.card.instanceId, entry);
    try {
        return await resolve();
    }
    finally {
        cards.delete(entry.card.instanceId);
        if (cards.size === 0)
            checking.delete(state);
    }
}
export function peekCheckedCard(state, instanceId) {
    return checking.get(state)?.get(instanceId);
}
/** Claim the card when an effect moves it into an area; it must no longer battle or move to trash afterward. */
export function takeCheckedCard(state, instanceId) {
    const cards = checking.get(state);
    const entry = cards?.get(instanceId);
    cards?.delete(instanceId);
    return entry?.card;
}

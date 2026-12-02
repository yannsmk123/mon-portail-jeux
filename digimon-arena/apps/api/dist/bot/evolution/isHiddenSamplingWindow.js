const SAMPLED_COMBAT_WINDOWS = new Set(["block", "counter"]);
export function isHiddenSamplingWindow({ engine, observer }) {
    if (engine.state.pendingDecision !== undefined) {
        return false;
    }
    const window = engine.state.combatWindow;
    return window === undefined || (window.seat === observer && SAMPLED_COMBAT_WINDOWS.has(window.kind));
}

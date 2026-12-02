export function currentCausingEffectBody(engine) {
    return engine.effectBodyTokens.at(-1) ?? engine.activeWindowToken;
}

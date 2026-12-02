export function weakenWeights({ weights, scales }) {
    const weakened = { ...weights };
    for (const [name, scale] of Object.entries(scales)) {
        weakened[name] = weights[name] * scale;
    }
    return weakened;
}

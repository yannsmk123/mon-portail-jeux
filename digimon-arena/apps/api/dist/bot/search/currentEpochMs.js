export function currentEpochMs() {
    return performance.timeOrigin + performance.now();
}

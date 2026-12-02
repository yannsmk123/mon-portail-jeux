const BYTES_PER_MEBIBYTE = 1024 * 1024;
function roundToThousandths(value) {
    return Math.round(value * 1_000) / 1_000;
}
function toMebibytes(bytes) {
    return Math.round(bytes / BYTES_PER_MEBIBYTE);
}
function getSearchShare({ searchActiveMs, processCpuMs }) {
    if (processCpuMs <= 0) {
        return 0;
    }
    return roundToThousandths(Math.min(1, searchActiveMs / processCpuMs));
}
export function buildProcessMetricsReport({ previous, current, eventLoopDelay, garbageCollection, memory, roomCounts, }) {
    const intervalMs = Math.max(1, current.atMs - previous.atMs);
    const processCpuMs = (current.processCpuMicros - previous.processCpuMicros) / 1_000;
    const searchActiveMs = current.search.activeMs - previous.search.activeMs;
    const mainThreadActiveMs = current.mainThreadActiveMs - previous.mainThreadActiveMs;
    return {
        intervalMs,
        processCpuCores: roundToThousandths(processCpuMs / intervalMs),
        mainThreadUtilization: roundToThousandths(mainThreadActiveMs / intervalMs),
        eventLoopDelayP99Ms: roundToThousandths(eventLoopDelay.p99Ms),
        eventLoopDelayMaxMs: roundToThousandths(eventLoopDelay.maxMs),
        garbageCollectionPauses: garbageCollection.pauses,
        garbageCollectionTotalMs: roundToThousandths(garbageCollection.totalMs),
        garbageCollectionMaxMs: roundToThousandths(garbageCollection.maxMs),
        heapUsedMb: toMebibytes(memory.heapUsedBytes),
        heapLimitMb: toMebibytes(memory.heapLimitBytes),
        residentMb: toMebibytes(memory.residentBytes),
        searchBusyCores: roundToThousandths(searchActiveMs / intervalMs),
        searchShareOfProcessCpu: getSearchShare({ searchActiveMs, processCpuMs }),
        searchesStarted: current.search.started - previous.search.started,
        searchesCompleted: current.search.completed - previous.search.completed,
        searchDeadlineFallbacks: current.search.fallbacks.deadline - previous.search.fallbacks.deadline,
        searchCapacityFallbacks: current.search.fallbacks.capacity - previous.search.fallbacks.capacity,
        searchErrorFallbacks: current.search.fallbacks.error - previous.search.fallbacks.error,
        ...roomCounts,
    };
}

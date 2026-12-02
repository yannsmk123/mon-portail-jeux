import type { EventLoopDelaySummary } from "#api/processMetrics/EventLoopDelaySummary";
import type { GarbageCollectionSummary } from "#api/processMetrics/GarbageCollectionSummary";
import type { MemorySummary } from "#api/processMetrics/MemorySummary";
import type { ProcessMetricsReport } from "#api/processMetrics/ProcessMetricsReport";
import type { ProcessMetricsSample } from "#api/processMetrics/ProcessMetricsSample";
import type { RoomCounts } from "#api/processMetrics/RoomCounts";
type Params = {
    previous: ProcessMetricsSample;
    current: ProcessMetricsSample;
    eventLoopDelay: EventLoopDelaySummary;
    garbageCollection: GarbageCollectionSummary;
    memory: MemorySummary;
    roomCounts: RoomCounts;
};
export declare function buildProcessMetricsReport({ previous, current, eventLoopDelay, garbageCollection, memory, roomCounts, }: Params): ProcessMetricsReport;
export {};
//# sourceMappingURL=buildProcessMetricsReport.d.ts.map
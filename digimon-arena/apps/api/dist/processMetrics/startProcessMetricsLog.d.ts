import type { LiveSearchWorkerUsage } from "#api/bot/search/LiveSearchWorkerUsage";
import type { RoomCounts } from "#api/processMetrics/RoomCounts";
type Params = {
    readSearchUsage: () => LiveSearchWorkerUsage;
    countRooms: () => RoomCounts;
};
export declare function startProcessMetricsLog({ readSearchUsage, countRooms }: Params): () => void;
export {};
//# sourceMappingURL=startProcessMetricsLog.d.ts.map
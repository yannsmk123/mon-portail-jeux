import { ROADMAP_STATUSES } from "#shared/roadmap/RoadmapStatus";
export function isRoadmapStatus(value) {
    return typeof value === "string" && ROADMAP_STATUSES.includes(value);
}
//# sourceMappingURL=isRoadmapStatus.js.map
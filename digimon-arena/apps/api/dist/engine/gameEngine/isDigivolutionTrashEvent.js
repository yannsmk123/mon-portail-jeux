const DIGIVOLUTION_TRASH_EVENTS = new Set([
    "onDigivolutionCardDiscarded",
    "onDigivolutionCardsDiscardedBatch",
    "onDigiBurstCardDiscarded",
    "whenDigivolutionTrashed",
]);
export function isDigivolutionTrashEvent(event) {
    return DIGIVOLUTION_TRASH_EVENTS.has(event);
}

import { currentEpochMs } from "#api/bot/search/currentEpochMs";
import { LiveSearchFailure } from "#api/bot/search/LiveSearchFailure";
import { LiveSearchFallback } from "#api/bot/search/LiveSearchFallback";
export function getSearchFailureFallback({ error, deadlineEpochMs }) {
    if (error instanceof LiveSearchFailure && error.fallback !== LiveSearchFallback.ERROR.value) {
        return error.fallback;
    }
    if (currentEpochMs() >= deadlineEpochMs) {
        return LiveSearchFallback.DEADLINE.value;
    }
    return LiveSearchFallback.ERROR.value;
}

import { COMMUNITY_GUIDE_MAX } from "@aegis/shared/decks/community";
import { normalizeDeckGuide } from "@aegis/shared/decks/guide/normalizeDeckGuide";
import { hasBlockedCommunityText } from "#api/community/hasBlockedCommunityText";
export function reviewDeckGuide({ raw }) {
    if (raw !== null && typeof raw !== "string") {
        return { allowed: false, error: "invalid_guide" };
    }
    const guide = normalizeDeckGuide({ raw });
    if (guide && guide.length > COMMUNITY_GUIDE_MAX) {
        return { allowed: false, error: "guide_too_long" };
    }
    if (guide && hasBlockedCommunityText(guide)) {
        return { allowed: false, error: "guide_not_allowed" };
    }
    return { allowed: true, guide };
}

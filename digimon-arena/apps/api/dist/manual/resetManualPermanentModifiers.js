import { ArraySchema } from "@colyseus/schema";
import { getCardDefinition } from "@aegis/shared/cards/registry";
export function resetManualPermanentModifiers({ permanent }) {
    const dp = getCardDefinition(permanent.topCard.cardId)?.dp ?? 0;
    permanent.baseDP = dp;
    permanent.currentDP = dp;
    permanent.securityAttack = 1;
    permanent.securityAttackModifier = 0;
    permanent.keywords = new ArraySchema();
    permanent.grantedKeywords = new ArraySchema();
    permanent.originalColorsOverride = new ArraySchema();
    permanent.manualStatuses = new ArraySchema();
    permanent.manualMarker = "";
}

import { CardKind, } from "@aegis/shared";
import { findPermanentInState } from "../../state/access.js";
/**
 * Reading a permanent's effective identity — the printed card plus whatever the
 * ledger grants it — and the two predicates the play prohibitions match with.
 */
/** Whether a prohibition `mode` covers the requested play/move action. */
export function modeMatches(mode, requested) {
    return mode === "playOrMove" || mode === requested;
}
/** Does a card definition satisfy a PlayMatch predicate (kind AND optional DP cap)? */
export function playMatchesCard(match, def) {
    // Digimon tokens are Digimon for play prohibitions (BT14-017/Q2381).
    // Q3834 permits the unrestricted player's effect, not every token play.
    if (match.kinds !== undefined && match.kinds.length > 0) {
        // Mother Eater is catalogued as a Digi-Egg because it begins in that deck, but its
        // own effect can play it into the battle area as a Digimon. Play prohibitions that
        // name Digimon therefore apply to that effect play (BT22-007 Q4861).
        const motherEaterAsDigimon = def.cardId === "BT22-007" && match.kinds.includes(CardKind.Digimon);
        if (!motherEaterAsDigimon && !match.kinds.some((k) => def.kinds.includes(k)))
            return false;
    }
    if (match.dpAtMost !== undefined && def.dp > match.dpAtMost)
        return false;
    return true;
}
export function ownerSeatOfPermanent(state, permanentId) {
    return findPermanentInState(state, permanentId)?.controllerSeat ?? 0;
}
/** Re-export the matcher so consumers can resolve a permanent's effective name set. */
export function effectiveNames(ledger, permanent, printedName) {
    const original = ledger.originalCardInfoOverride(permanent.permanentId)?.name ?? printedName;
    return [original.toLowerCase(), ...ledger.grantedExactNames(permanent.permanentId)];
}
/** Live base information used by printed and alternate digivolution requirements. */
export function effectiveDigivolutionBase(ledger, permanent, printed) {
    return {
        ...printed,
        nameEn: ledger.originalCardInfoOverride(permanent.permanentId)?.name ?? printed.nameEn,
        colors: effectiveColors(ledger, permanent.permanentId, printed.colors),
        kinds: effectiveKinds(ledger, permanent.permanentId, printed.kinds),
    };
}
/**
 * A permanent's EFFECTIVE color set: its printed colors UNIONED with every continuously
 * (BaseCardColors then each active color-grant appends, then Distinct; documented behavior).
 * The color-legality consumers read this instead of the printed colors so an "also treated
 * as <color>" grant is observed. `printedColors` are CardColor values (strings).
 */
export function effectiveColors(ledger, permanentId, printedColors) {
    const original = ledger.originalCardInfoOverride(permanentId)?.colors ?? printedColors;
    const seen = new Set(original);
    for (const color of ledger.grantedColors(permanentId))
        seen.add(color);
    return [...seen];
}
/**
 * A permanent's EFFECTIVE card kinds: its printed `CardDefinition.kinds` UNIONED
 * layering (static kinds then each active KindGrant appends). The type-check
 * gates (combat legality, effect filter matching) read this instead of the
 * printed kinds so a "treated as a Digimon" grant (HARD-01) is observed.
 */
export function effectiveKinds(ledger, permanentId, printedKinds) {
    const seen = new Set(printedKinds);
    for (const k of ledger.grantedKinds(permanentId))
        seen.add(k);
    return [...seen];
}
/** A permanent's printed traits unioned with active runtime trait grants. */
export function effectiveTraits(ledger, permanentId, printedTraits) {
    const byLowercase = new Map();
    for (const trait of printedTraits)
        byLowercase.set(trait.toLowerCase(), trait);
    for (const trait of ledger.grantedTraits(permanentId)) {
        if (!byLowercase.has(trait.toLowerCase()))
            byLowercase.set(trait.toLowerCase(), trait);
    }
    return [...byLowercase.values()];
}

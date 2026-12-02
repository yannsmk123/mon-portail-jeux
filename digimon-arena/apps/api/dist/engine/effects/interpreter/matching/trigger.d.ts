import type { EffectContext } from "../../EffectContext.js";
import type { Filter } from "@aegis/shared";
/**
 * Resolve the permanent whose entry/exit drove a SubTrigger event (the played card, the
 * deleted permanent, the attacker, …) from the freshly bound context's `trigger` payload,
 * and test the captured `sourceFilter` against it. Controller scope ("mine"/"opponent") is
 * checked relative to the watcher's source seat (via `seatsForController`, exactly as the
 * normal target enumeration does); the rest of the filter (kind/colors/level/trait/DP) goes
 * through `permanentMatchesFilter`. An unresolved subject never matches (the event is not
 * about a card this watcher cares for).
 */
export declare function matchingSubjectPermanentIds(subCtx: EffectContext, filter: Filter): string[];
export declare function subjectMatchesFilter(subCtx: EffectContext, filter: Filter): boolean;
/**
 * whenAddSecurity trait gate: did at least one card JUST ADDED to the watcher controller's
 * security stack (TriggerInfo.addedToSecurityInstanceIds) match `filter`, while being FACE UP?
 * EqualsTraits("Zaxon"))`). A ＜Recovery＞-style face-down add never satisfies it. An absent
 * filter (no trait clause) means "any added card" — but the IR always carries the trait filter.
 */
export declare function triggerAddedSecurityMatches(ctx: EffectContext, filter: Filter | undefined): boolean;
/**
 * triggerSubjectHasColor gate: does the permanent that drove this SubTrigger event
 * (TriggerInfo.subjectPermanentId — the just-played / just-digivolved Digimon) carry one of
 * (`permanent.TopCard.CardColors.Contains(CardColor.Red)`), read at activation (fire) time so
 * a Digimon that digivolved to a red stage is checked POST-digivolve (KB Q6290/Q6291). An
 * unresolved subject, a subject with no top card, or an absent color filter never matches.
 */
export declare function triggerSubjectMatchesColor(ctx: EffectContext, filter: Filter | undefined): boolean;
export declare function triggerSubjectMatchesFilter(ctx: EffectContext, filter: Filter | undefined): boolean;
//# sourceMappingURL=trigger.d.ts.map
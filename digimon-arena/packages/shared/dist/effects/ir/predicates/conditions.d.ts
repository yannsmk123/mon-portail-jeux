import type { Filter } from "../filters/filter.js";
/**
 * A gating condition ("If ...", "While ..."). The parsed predicate stays loose: recognized
 * structured forms plus a `raw` fallback. An unrecognized condition means "cannot evaluate"
 * and does not fire, rather than guessing.
 */
export interface Condition {
    kind: "true" | "youHave" | "anyHas" | "youHaveGreenLevelAtLeastInBattle" | "breedingActionAvailable" | "opponentHas" | "youHaveNone" | "opponentHasNone" | "memoryAtLeast" | "memoryAtMost" | "securityAtLeast" | "securityAtMost" | "faceUpSecurityAtMost" | "handAtMost" | "handAtLeast" | "isYourTurn" | "isOpponentsTurn" | "phaseIs" | "selfBattlesOpponentMatching" | "duringAttack" | "wouldBeUsedAsOption" | "attackTargetsPlayer" | "attackTargetMatchesFilter" | "lastTargetDpAtLeast" | "lastTargetDpAtMostSelf" | "lastTargetDpGreaterThanSelf" | "lastTargetCanTrashDigivolution" | "lastTargetPlayCostAtMost" | "triggerRevealedFromDeck" | "triggerRevealedMatchesFilter" | "triggerAllRevealedMatchFilter" | "lastTrashedMatchesFilter" | "triggerAttackBy" | "allYoursMatchFilter" | "breedingAreaEmpty" | "digivolutionCountCompare" | "digivolutionCardCount" | "triggerPlayCostAtMostStackCount" | "selfDigivolutionStackHasTrait" | "selfLacksInDigivolutionCards" | "selfDigivolutionStackDistinctNameCount" | "selfDigivolutionStackMatchesFilter" | "selfDigivolutionStackHasColor" | "selfDigivolutionStackHasNonColor" | "selfDigivolutionStackDistinctColorCount" | "selfTopHasText" | "selfDigivolutionCountAtLeast" | "selfLinkCountAtLeast" | "selfLinkedMatchesFilter" | "selfDigivolutionCountExactly" | "selfDigivolutionStackCountAtLeast" | "selfDigivolutionStackHasSameLevelPair" | "selfIsSuspended" | "selfUnsuspended" | "selfCanDeclareAttack" | "selfDpAtLeast" | "allOf" | "anyOf" | "not" | "ifThisEffectDidNotDelete" | "lastDeletedMatchesFilter" | "ifThisEffectDidNotDeleteChosenTarget" | "ifThisEffectDidNotSuspend" | "ifThisEffectUsed" | "ifThisEffectDigivolved" | "ifThisEffectActed" | "ifThisEffectDidNotAct" | "ifOpponentDeclined" | "opponentDeclinedTrash" | "triggerSecurityIsYours" | "triggerSecurityIsOpponents" | "triggerAddedSecurityHasTrait" | "triggerByYourEffect" | "triggerByYourDigimonEffect" | "triggerEnteredByEffect" | "triggerPlayedOrDigivolvedByEffect" | "selfEnteredByEffect" | "triggerPlayedByEffectSource" | "triggerPlayedByDecode" | "lastSuspendedIsMine" | "triggerOptionCostAtLeast" | "triggerOptionMatchesFilter" | "triggerSubjectHasColor" | "triggerSubjectMatchesFilter" | "triggerDigivolvedSameLevel" | "triggerSubjectStackHasSameLevel" | "triggerDeletedLevelAtLeast" | "triggerDeletedMatchesFilter" | "triggerDeletedStackMatchesFilter" | "triggerDeleterIsSelf" | "triggerAttackerIsSelf" | "triggerAttackerMatchesFilter" | "triggerDefenderIsSelf" | "triggerDefenderMatchesFilter" | "triggerRemovedSecuritySeat" | "triggerSecurityRemovedByEffect" | "triggerHandTrashedSeat" | "triggeredByEffect" | "triggerRemovalCause" | "triggerDeletedIsOpponent" | "triggerDeletedIsYourOther" | "triggerDeletedByDpZero" | "triggerIsFirstDeletedPermanent" | "noTamerInDigivolution" | "noFaceUpSecurity" | "selfHasNoDigivolutionCards" | "selfHadDigivolutionCards" | "notEnteredThisTurn" | "isDnaDigivolving" | "digivolvedFromZone" | "playedFromZone" | "zoneCount" | "combinedTrashCount" | "zoneColorCount" | "securityCompare" | "handCompare" | "securityAtMostSelfFaceDownDigivolutionCards" | "sourceWasFaceUpSecurity" | "totalSecurityCount" | "totalDigimonCount" | "totalDigimonGte" | "totalDigimonLevelsGte" | "permanentCount" | "selfHasMinTrash" | "selfHasTrait" | "selfIsInBattleArea" | "selfHasKeyword" | "selfHasOnPlayEffect" | "youDigivolvedThisTurn" | "opponentDidNotAttackWithDigimonThisTurn" | "selfHasName" | "selfColorCount" | "selfLevelIs" | "selfLevelAtLeast" | "stackHasSameLevelCards" | "digiXrosCount" | "selfHasInDigivolutionCards" | "bindingEmpty" | "lastEffectDidNotAct" | "bindingExists" | "bindingContains" | "boardCountCompare" | "triggerSourceNotDeletedAtSameTiming" | "triggerAttackerSurvivedBattle" | "selfHasNameContaining" | "orConditions" | "namedCountAtLeast" | "raw";
    filter?: Filter;
    count?: number;
    /**
     * For `opponentHas` / `youHave`: minimum permanent count, default 1. Kept separate from
     * `count` so "if your opponent has 2 or more Digimon" does not overload it (BT19-026).
     */
    countMin?: number;
    countMax?: number;
    value?: number;
    phase?: "Active" | "Draw" | "Breeding" | "Main" | "End" | "None";
    /**
     * For memoryAtLeast/memoryAtMost: which side of the gauge is compared. Omitted reads the
     * effect owner's side, the same as "mine"/"self".
     */
    controller?: "mine" | "self" | "opponent";
    seat?: "mine" | "opponent" | "any";
    zone?: "hand" | "trash" | "security" | "deck" | "battleArea" | "digivolutionCards";
    op?: "gte" | "lte" | "lt" | "gt" | "eq";
    /** For `boardCountCompare`: left operand, default opponent. */
    left?: "mine" | "opponent";
    /** For `boardCountCompare`: right operand, default mine. */
    right?: "mine" | "opponent";
    /** For `zoneColorCount`. */
    cardType?: "Digimon" | "Tamer" | "Option";
    /** For `zoneColorCount`: the only supported aggregation. */
    unit?: "distinctColors";
    /** For `digiXrosCount`. */
    minimum?: number;
    /** For `triggerPlayedByEffectSource`. */
    sourceCardId?: string;
    /** For `allOf`/`anyOf`: a true AND of independent checks. */
    conditions?: Condition[];
    /** For `not`. */
    condition?: Condition;
    /** For `selfHasInDigivolutionCards`. */
    nameOrTrait?: {
        tokens: string[];
        match: "name" | "nameExact" | "trait" | "traitContains" | "text" | "any";
    }[];
    /** For the `binding*` kinds: the binding written by a preceding `bindResultAs`. */
    ref?: string;
    /** For `namedCountAtLeast`: the name a preceding `trackCount` wrote. */
    countSource?: string;
    /** For `selfHasNameContaining`: OR-matched substrings (BT20-080). */
    names?: string[];
    /** For `selfHasNameContaining`: names that disqualify an otherwise matching host. */
    excludeNames?: string[];
    /** For `selfHasKeyword`. */
    keyword?: string;
    /** For `triggerRemovalCause`. */
    removalCause?: "byEffect" | "byBattle" | "byRule";
    /** Optional named deletion procedure paired with `triggerRemovalCause`. */
    removalMechanic?: "Overclock";
    raw?: string;
    matchPredicate?: string;
}
//# sourceMappingURL=conditions.d.ts.map
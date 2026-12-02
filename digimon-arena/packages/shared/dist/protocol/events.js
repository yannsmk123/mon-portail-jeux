import { CardMovePosition } from "#shared/protocol/CardMovePosition";
/**
 * Runtime enumeration of ServerEventKind, pinned to the type in both directions the
 * same way DECISION_KINDS is: `satisfies` rejects an entry that isn't a real kind, and
 * `_ServerEventKindsComplete` rejects a kind missing from this array.
 *
 * It exists so the client can assert that every event the server can send reaches a
 * player-facing surface (match log, opponent action feed, combat-prompt overlay) or is
 * listed as deliberately silent — see uiCompleteness.test.ts. Without it, a new event
 * kind could ship narrating nothing and no test would notice.
 */
export const SERVER_EVENT_KINDS = [
    "manualAction",
    "matchStarted",
    "phaseChanged",
    "cardPlayed",
    "digivolved",
    "hatched",
    "movedFromBreeding",
    "memoryChanged",
    "attackDeclared",
    "blockWindowOpened",
    "blocked",
    "blockDeclined",
    "counterWindowOpened",
    "counterResolved",
    "alliancePrompt",
    "allianceResolved",
    "evadePrompt",
    "evadeResolved",
    "barrierPrompt",
    "barrierResolved",
    "battleCompared",
    "combatResolved",
    "attackEnded",
    "deletionPrevented",
    "securityRevealed",
    "securityChecked",
    "securityRecovered",
    "deckShuffled",
    "cardRevealed",
    "effectTargetsSelected",
    "effectActivated",
    "effectTriggered",
    "resolutionOrderChosen",
    "effectOptionChosen",
    "effectClauseAdvanced",
    "effectResolved",
    "effectHadNoEffect",
    "dpModifierApplied",
    "cardsMoved",
    "stackTopResolved",
    "turnEnded",
    "actionRejected",
    "gameOver",
    "finalReveal",
    "batchClosed",
];
const _serverEventKindsComplete = true;
void _serverEventKindsComplete;
/**
 * `cardsMoved.to` for a return that lands UNDER the whole deck rather than on top.
 *
 * Not a {@link Zone} member: the deck bottom is a POSITION within the deck, while `Zone`
 * members are the storage arrays the engine switches on (`zoneArrayOf`), so adding one there
 * would push a non-array through every one of those switches. `cardsMoved.to` is a free-form
 * display label that no rules code branches on, which is why the position is safe to name here.
 */
export const DECK_BOTTOM = CardMovePosition.DECK_BOTTOM.value;
/**
 * The ServerEvent kinds answered by a dedicated intent (declareBlock/
 * declineBlock, respondCounter, respondAlliance, respondEvade, respondBarrier)
 * rather than respondDecision. `satisfies` pins each entry to a real
 * ServerEventKind, so renaming or removing one of these in the ServerEvent union
 * fails typecheck here; see the UI completeness invariant in API-CONTRACT.md for
 * how new combat-prompt events get UI coverage enforced (uiCompleteness.test.ts).
 */
export const COMBAT_PROMPT_EVENTS = [
    "blockWindowOpened",
    "counterWindowOpened",
    "alliancePrompt",
    "evadePrompt",
    "barrierPrompt",
];
/**
 * Runtime enumeration of TargetFate, pinned to the type the same way DECISION_KINDS
 * is: a fate added to the union without a client badge fails typecheck here.
 */
export const TARGET_FATES = [
    "delete",
    "trash",
    "returnToHand",
    "returnToDeck",
    "returnToEggDeck",
    "suspend",
    "unsuspend",
    "digivolve",
];
const _targetFatesComplete = true;
void _targetFatesComplete;
/**
 * Runtime enumeration of DecisionKind, pinned to the type in both directions:
 * `satisfies` rejects an entry that isn't a real DecisionKind, and
 * `_DecisionKindsComplete` below rejects a DecisionKind missing from this
 * array. A UI decision-kind renderer added without updating this list — or a
 * new DecisionRequest.kind added without a UI renderer — fails typecheck or
 * apps/web/src/game/decisionContract.test.tsx, which also requires every
 * `options` field to name the web module that reads it.
 */
export const DECISION_KINDS = [
    "optional",
    "chooseTargets",
    "selectCards",
    "orderCards",
    "orderTriggers",
    "chooseOption",
    "mulligan",
];
const _decisionKindsComplete = true;
void _decisionKindsComplete;
//# sourceMappingURL=events.js.map
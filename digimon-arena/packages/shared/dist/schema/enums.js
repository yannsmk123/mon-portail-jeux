// Engine enums shared by the server, client, and card modules.
// Ordering is significant where the original code depends on it; do not reorder.
// CardColor order matches documented behavior enum CardColor. String-valued so the
// generated card data (cards.json) stores readable names that are directly
// assignable to CardColor. Declaration order is preserved; do not reorder.
export var CardColor;
(function (CardColor) {
    CardColor["Red"] = "Red";
    CardColor["Blue"] = "Blue";
    CardColor["Yellow"] = "Yellow";
    CardColor["Green"] = "Green";
    CardColor["White"] = "White";
    CardColor["Black"] = "Black";
    CardColor["Purple"] = "Purple";
    CardColor["None"] = "None";
})(CardColor || (CardColor = {}));
// CardKind matches documented behavior enum CardKind. String-valued for the same
// reason as CardColor.
export var CardKind;
(function (CardKind) {
    CardKind["Digimon"] = "Digimon";
    CardKind["Tamer"] = "Tamer";
    CardKind["Option"] = "Option";
    CardKind["DigiEgg"] = "DigiEgg";
})(CardKind || (CardKind = {}));
// The four game phases, plus idle/cleanup markers retained by the wire protocol.
export var Phase;
(function (Phase) {
    Phase["Active"] = "Active";
    Phase["Draw"] = "Draw";
    Phase["Breeding"] = "Breeding";
    Phase["Main"] = "Main";
    /** Legacy cleanup/input-closed marker, not a fifth game phase (CR 6-1-2 / 6-6). */
    Phase["End"] = "End";
    Phase["None"] = "None";
})(Phase || (Phase = {}));
// Zones a card instance can live in.
export var Zone;
(function (Zone) {
    Zone["Deck"] = "deck";
    Zone["Hand"] = "hand";
    Zone["BattleArea"] = "battleArea";
    Zone["Breeding"] = "breeding";
    Zone["Security"] = "security";
    Zone["Trash"] = "trash";
    Zone["EggDeck"] = "eggDeck";
    /** Face-down Delay Option cards waiting to activate (Comprehensive Rules §16-17). */
    Zone["Delay"] = "delay";
})(Zone || (Zone = {}));
// Effect timing windows. Subset of the source ~60-value EffectTiming; extend as
// the card implementation surfaces cards that need additional windows.
export var EffectTiming;
(function (EffectTiming) {
    EffectTiming[EffectTiming["OnStartTurn"] = 0] = "OnStartTurn";
    EffectTiming[EffectTiming["OnStartMainPhase"] = 1] = "OnStartMainPhase";
    EffectTiming[EffectTiming["OnEndMainPhase"] = 2] = "OnEndMainPhase";
    EffectTiming[EffectTiming["OnEndTurn"] = 3] = "OnEndTurn";
    EffectTiming[EffectTiming["OnDraw"] = 4] = "OnDraw";
    EffectTiming[EffectTiming["OnAddHand"] = 5] = "OnAddHand";
    EffectTiming[EffectTiming["OnPlay"] = 6] = "OnPlay";
    EffectTiming[EffectTiming["WhenDigivolving"] = 7] = "WhenDigivolving";
    EffectTiming[EffectTiming["OnEnterFieldAnyone"] = 8] = "OnEnterFieldAnyone";
    EffectTiming[EffectTiming["OnLeaveFieldAnyone"] = 9] = "OnLeaveFieldAnyone";
    EffectTiming[EffectTiming["WhenPermanentWouldBeDeleted"] = 10] = "WhenPermanentWouldBeDeleted";
    EffectTiming[EffectTiming["OnDestroyedAnyone"] = 11] = "OnDestroyedAnyone";
    EffectTiming[EffectTiming["OnUseAttack"] = 12] = "OnUseAttack";
    EffectTiming[EffectTiming["OnAllyAttack"] = 13] = "OnAllyAttack";
    EffectTiming[EffectTiming["OnAttackTargetChanged"] = 14] = "OnAttackTargetChanged";
    EffectTiming[EffectTiming["OnBlockAnyone"] = 15] = "OnBlockAnyone";
    EffectTiming[EffectTiming["OnEndAttack"] = 16] = "OnEndAttack";
    EffectTiming[EffectTiming["OnEndBattle"] = 17] = "OnEndBattle";
    EffectTiming[EffectTiming["OnGetDamage"] = 18] = "OnGetDamage";
    EffectTiming[EffectTiming["OnSecurityCheck"] = 19] = "OnSecurityCheck";
    EffectTiming[EffectTiming["OnDetermineDoSecurityCheck"] = 20] = "OnDetermineDoSecurityCheck";
    EffectTiming[EffectTiming["OnLoseSecurity"] = 21] = "OnLoseSecurity";
    EffectTiming[EffectTiming["OnAddSecurity"] = 22] = "OnAddSecurity";
    EffectTiming[EffectTiming["OnTappedAnyone"] = 23] = "OnTappedAnyone";
    EffectTiming[EffectTiming["OnUnTappedAnyone"] = 24] = "OnUnTappedAnyone";
    EffectTiming[EffectTiming["OnUseOption"] = 25] = "OnUseOption";
    EffectTiming[EffectTiming["SecuritySkill"] = 26] = "SecuritySkill";
    EffectTiming[EffectTiming["OnDeclaration"] = 27] = "OnDeclaration";
    EffectTiming[EffectTiming["AfterPayCost"] = 28] = "AfterPayCost";
    EffectTiming[EffectTiming["BeforePayCost"] = 29] = "BeforePayCost";
    EffectTiming[EffectTiming["RulesTiming"] = 30] = "RulesTiming";
    /** A permanent moved between the breeding and battle areas (CardObjectController.MovePermanent). */
    EffectTiming[EffectTiming["OnMove"] = 31] = "OnMove";
    /** This card was trashed from the security stack BY AN EFFECT (not by a security check). */
    EffectTiming[EffectTiming["OnDiscardSecurity"] = 32] = "OnDiscardSecurity";
    /** A Digimon deleted an opponent's Digimon in battle (attacker won the battle). */
    EffectTiming[EffectTiming["OnBattleDeleteOpponent"] = 33] = "OnBattleDeleteOpponent";
    /** A card in the battle area was trashed by an effect (BT19-095; CAP-F5). */
    EffectTiming[EffectTiming["WhenTrashedFromBattleArea"] = 34] = "WhenTrashedFromBattleArea";
    EffectTiming[EffectTiming["None"] = 35] = "None";
    /**
     * §11-3 Counter Timing: the window, opened after an attack's When Attacking
     * effects resolve and before block timing, where the non-turn (defending)
     * player may activate a [Counter] effect. Appended as the FINAL member (after
     * `None`) so every preceding implicit ordinal is unchanged — the same
     * append-only precedent as `EffectDuration.Permanent`.
     */
    EffectTiming[EffectTiming["OnCounterTiming"] = 36] = "OnCounterTiming";
    /** A card has just become a link card and resolves its printed [When Linking] effect. */
    EffectTiming[EffectTiming["OnLinking"] = 37] = "OnLinking";
})(EffectTiming || (EffectTiming = {}));
// Readable card-text aliases used by public behavioral tests and card-facing callers.
// Namespace constants preserve the enum's existing numeric values and reverse mappings.
(function (EffectTiming) {
    EffectTiming.StartOfYourMainPhase = EffectTiming.OnStartMainPhase;
    EffectTiming.StartOfYourTurn = EffectTiming.OnStartTurn;
    EffectTiming.EndOfYourTurn = EffectTiming.OnEndTurn;
    EffectTiming.EndOfOpponentsTurn = EffectTiming.OnEndTurn;
    EffectTiming.EndOfAllTurns = EffectTiming.OnEndTurn;
    EffectTiming.EndOfAttack = EffectTiming.OnEndAttack;
    EffectTiming.OnDeletion = EffectTiming.OnDestroyedAnyone;
    EffectTiming.Security = EffectTiming.SecuritySkill;
    EffectTiming.WhenMoving = EffectTiming.OnMove;
})(EffectTiming || (EffectTiming = {}));
// Duration of a temporary modifier; mirrors documented behavior EffectDuration.
export var EffectDuration;
(function (EffectDuration) {
    EffectDuration[EffectDuration["UntilEachTurnEnd"] = 0] = "UntilEachTurnEnd";
    EffectDuration[EffectDuration["UntilOpponentTurnEnd"] = 1] = "UntilOpponentTurnEnd";
    EffectDuration[EffectDuration["UntilOwnerTurnEnd"] = 2] = "UntilOwnerTurnEnd";
    EffectDuration[EffectDuration["UntilEndAttack"] = 3] = "UntilEndAttack";
    EffectDuration[EffectDuration["UntilEndBattle"] = 4] = "UntilEndBattle";
    EffectDuration[EffectDuration["UntilOwnerActivePhase"] = 5] = "UntilOwnerActivePhase";
    EffectDuration[EffectDuration["UntilCalculateFixedCost"] = 6] = "UntilCalculateFixedCost";
    EffectDuration[EffectDuration["UntilNextUntap"] = 7] = "UntilNextUntap";
    /**
     * A genuinely-permanent grant (name/trait/color) installed by a resolved
     * (triggered, non-static) effect. No boundary sweep ever clears it. Appended
     * as the FINAL member so every preceding implicit ordinal is unchanged.
     */
    EffectDuration[EffectDuration["Permanent"] = 8] = "Permanent";
})(EffectDuration || (EffectDuration = {}));
//# sourceMappingURL=enums.js.map
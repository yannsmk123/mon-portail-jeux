export declare enum CardColor {
    Red = "Red",
    Blue = "Blue",
    Yellow = "Yellow",
    Green = "Green",
    White = "White",
    Black = "Black",
    Purple = "Purple",
    None = "None"
}
export declare enum CardKind {
    Digimon = "Digimon",
    Tamer = "Tamer",
    Option = "Option",
    DigiEgg = "DigiEgg"
}
export declare enum Phase {
    Active = "Active",
    Draw = "Draw",
    Breeding = "Breeding",
    Main = "Main",
    /** Legacy cleanup/input-closed marker, not a fifth game phase (CR 6-1-2 / 6-6). */
    End = "End",
    None = "None"
}
export declare enum Zone {
    Deck = "deck",
    Hand = "hand",
    BattleArea = "battleArea",
    Breeding = "breeding",
    Security = "security",
    Trash = "trash",
    EggDeck = "eggDeck",
    /** Face-down Delay Option cards waiting to activate (Comprehensive Rules §16-17). */
    Delay = "delay"
}
export declare enum EffectTiming {
    OnStartTurn = 0,
    OnStartMainPhase = 1,
    OnEndMainPhase = 2,
    OnEndTurn = 3,
    OnDraw = 4,
    OnAddHand = 5,
    OnPlay = 6,
    WhenDigivolving = 7,
    OnEnterFieldAnyone = 8,
    OnLeaveFieldAnyone = 9,
    WhenPermanentWouldBeDeleted = 10,
    OnDestroyedAnyone = 11,
    OnUseAttack = 12,
    OnAllyAttack = 13,
    OnAttackTargetChanged = 14,
    OnBlockAnyone = 15,
    OnEndAttack = 16,
    OnEndBattle = 17,
    OnGetDamage = 18,
    OnSecurityCheck = 19,
    OnDetermineDoSecurityCheck = 20,
    OnLoseSecurity = 21,
    OnAddSecurity = 22,
    OnTappedAnyone = 23,
    OnUnTappedAnyone = 24,
    OnUseOption = 25,
    SecuritySkill = 26,
    OnDeclaration = 27,
    AfterPayCost = 28,
    BeforePayCost = 29,
    RulesTiming = 30,
    /** A permanent moved between the breeding and battle areas (CardObjectController.MovePermanent). */
    OnMove = 31,
    /** This card was trashed from the security stack BY AN EFFECT (not by a security check). */
    OnDiscardSecurity = 32,
    /** A Digimon deleted an opponent's Digimon in battle (attacker won the battle). */
    OnBattleDeleteOpponent = 33,
    /** A card in the battle area was trashed by an effect (BT19-095; CAP-F5). */
    WhenTrashedFromBattleArea = 34,
    None = 35,
    /**
     * §11-3 Counter Timing: the window, opened after an attack's When Attacking
     * effects resolve and before block timing, where the non-turn (defending)
     * player may activate a [Counter] effect. Appended as the FINAL member (after
     * `None`) so every preceding implicit ordinal is unchanged — the same
     * append-only precedent as `EffectDuration.Permanent`.
     */
    OnCounterTiming = 36,
    /** A card has just become a link card and resolves its printed [When Linking] effect. */
    OnLinking = 37
}
export declare namespace EffectTiming {
    const StartOfYourMainPhase = OnStartMainPhase;
    const StartOfYourTurn = OnStartTurn;
    const EndOfYourTurn = OnEndTurn;
    const EndOfOpponentsTurn = OnEndTurn;
    const EndOfAllTurns = OnEndTurn;
    const EndOfAttack = OnEndAttack;
    const OnDeletion = OnDestroyedAnyone;
    const Security = SecuritySkill;
    const WhenMoving = OnMove;
}
export declare enum EffectDuration {
    UntilEachTurnEnd = 0,
    UntilOpponentTurnEnd = 1,
    UntilOwnerTurnEnd = 2,
    UntilEndAttack = 3,
    UntilEndBattle = 4,
    UntilOwnerActivePhase = 5,
    UntilCalculateFixedCost = 6,
    UntilNextUntap = 7,
    /**
     * A genuinely-permanent grant (name/trait/color) installed by a resolved
     * (triggered, non-static) effect. No boundary sweep ever clears it. Appended
     * as the FINAL member so every preceding implicit ordinal is unchanged.
     */
    Permanent = 8
}
export type Seat = 0 | 1;
//# sourceMappingURL=enums.d.ts.map
import type { AttackRedirection } from "#shared/schema/AttackRedirection";
import { Schema, ArraySchema } from "@colyseus/schema";
import { CardInstance } from "./CardInstance.js";
import type { Seat } from "./enums.js";
/**
 * A field position: a top card plus its digivolution stack and any linked cards.
 * Mirrors documented behavior.
 */
export declare class Permanent extends Schema {
    attackRedirectTargets: Record<string, AttackRedirection>;
    permanentId: string;
    controllerSeat: Seat;
    topCard: CardInstance;
    stack: ArraySchema<CardInstance>;
    linked: ArraySchema<CardInstance>;
    baseDP: number;
    currentDP: number;
    isSuspended: boolean;
    inBreeding: boolean;
    enterFieldTurnCount: number;
    burstDigivolvePendingTrash: boolean;
    placedByEffect: boolean;
    enteredByEffect: boolean;
    invalidNoDpStackTop: boolean;
    activatableEffectsJson: string;
    keywords: ArraySchema<string>;
    grantedKeywords: ArraySchema<string>;
    grantedEffectTexts: ArraySchema<string>;
    originalNameOverride: string;
    originalColorsOverride: ArraySchema<string>;
    originalDPOverride: number;
    digiXrosNames: ArraySchema<string>;
    summoningSick: boolean;
    cannotAttack: boolean;
    cannotBlock: boolean;
    cannotSuspend: boolean;
    cannotDigivolve: boolean;
    cannotUnsuspend: boolean;
    cannotActivateWhenDigivolving: boolean;
    immuneToOpponentDigimonEffects: boolean;
    immuneToOpponentOptionEffects: boolean;
    immuneToOpponentTamerEffects: boolean;
    protectedFromDpReduction: boolean;
    protectedFromDeDigivolve: boolean;
    protectedFromEffectDeletion: boolean;
    protectedFromBattleDeletion: boolean;
    protectedFromEffectReturn: boolean;
    attacksAtStartOfMainPhase: boolean;
    forcedAttackGrantsJson: string;
    securityAttack: number;
    securityAttackModifier: number;
    attackablePermanentIds: ArraySchema<string>;
    canAttackPlayer: boolean;
    vortexAttackablePermanentIds: ArraySchema<string>;
    canVortexAttackPlayer: boolean;
    protectedFromStackTrash: boolean;
    protectedFromStackReturn: boolean;
    heldDpEffectsJson: string;
    manualMarker: string;
    manualStatuses: ArraySchema<string>;
    retainedDpDelta: number;
    cannotUnsuspendAtAll: boolean;
    cannotAttackPlayers: boolean;
}
//# sourceMappingURL=Permanent.d.ts.map
import { EffectDuration, type CardDefinition, type Seat } from "@aegis/shared";
import type { Primitives } from "../EffectContext.js";
import type { PrimitivesContext } from "./context.js";
/**
 * The static-continuous prohibitions: what a permanent or player cannot do,
 * and for how long.
 */
export declare function createRestrictionsVerbs(pc: PrimitivesContext): {
    restrict: (permanentId: string, restriction: Parameters<Primitives["restrict"]>[1], duration: EffectDuration, opts?: {
        fromSourceKind?: string[];
        byOpponentEffectsOnly?: boolean;
        byEffectsOnly?: boolean;
        exceptInBattle?: boolean;
        continuous?: boolean;
    }) => void;
    restrictPlayer: (seat: Seat, restriction: import("../EffectContext.js").EnforcedRestriction, duration: EffectDuration, matches: (permanentId: string) => boolean, opts?: {
        sourceCardId?: string;
        effectText?: string;
        matchesAsDigimon?: (permanentId: string, asDigimon: CardDefinition) => boolean;
        fromSourceKind?: string[];
        byOpponentEffectsOnly?: boolean;
        byEffectsOnly?: boolean;
        exceptInBattle?: boolean;
    }) => void;
    restrictAttackTarget: (attackerPermanentId: string, targetPermanentId: string, duration: EffectDuration) => void;
    grantCanAttackUnsuspended: (permanentId: string, duration: EffectDuration, opts?: {
        noDigivolutionCards?: boolean;
        defenderLevelMax?: number;
    }) => void;
    grantVortexCanAttackPlayers: (permanentId: string, duration: EffectDuration) => void;
    armSuspendRestrictionSource: (permanentId: string, duration: EffectDuration) => void;
    hasSuspendRestrictionSource: (permanentId: string) => boolean;
    isBeAffectedBySourceKind: (permanentId: string, sourceKind: string) => boolean;
    isUnaffectableByOpponentEffects: (permanentId: string) => boolean;
    isUnaffectedByOwnEffects: (permanentId: string, sourceKinds: readonly string[]) => boolean;
    restrictDigivolveInto: (permanentId: string, matchesInto: (def: CardDefinition) => boolean, duration: EffectDuration) => void;
    minDpFloor: (permanentId: string, floor: number, duration: EffectDuration) => void;
    stackTrashLock: (permanentId: string, duration: EffectDuration) => void;
    seatStackTrashLock: (ownerSeat: Seat, duration: EffectDuration) => void;
    stackCardTrashLock: (instanceId: string, ownerSeat: Seat, duration: EffectDuration) => void;
    securityAttackInvert: (permanentId: string, duration: EffectDuration) => void;
    delayedDeletePlayed: (playedPermanentId: string, timing?: "endOfOwnerTurn" | "endOfOpponentTurn" | "endOfCurrentTurn", sourceCardId?: string, printedClause?: string) => void;
    delayedGainMemory: (seat: Seat, amount: number, activationContext?: import("../EffectContext.js").EffectContext) => void;
    endAttack: () => void;
    grantNameTrait: (permanentId: string, kind: "name" | "trait", tokens: string[], duration: EffectDuration, opts?: {
        digiXrosOnly?: boolean;
        fromRule?: boolean;
        nameContainsOnly?: boolean;
    }) => void;
};
//# sourceMappingURL=restrictions.d.ts.map
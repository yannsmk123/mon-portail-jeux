import type { PrimitivesContext } from "./context.js";
/**
 * Effect-resolution bookkeeping: announcing an effect, and the stack recording
 * which seat and source is resolving.
 */
export declare function createSessionVerbs(pc: PrimitivesContext): {
    announceEffect: (ctx: import("../EffectContext.js").EffectContext, effect: {
        effectKey: string;
        description: string;
        timing: string;
        effectTextPart?: string;
        isInherited?: boolean;
        beforeRemoval?: boolean;
        activatedBy?: {
            cardId: string;
            timing?: string;
        };
    }) => () => void;
    announceEffectOption: (ctx: import("../EffectContext.js").EffectContext, clause: string) => void;
    announceEffectClauseAdvanced: (ctx: import("../EffectContext.js").EffectContext, clause: string) => void;
    enterEffectResolution: (seat: import("@aegis/shared").Seat, sourceKinds?: string[], sourcePermanentId?: string) => void;
    leaveEffectResolution: () => void;
    resolvingEffectSourceKinds: () => readonly string[] | undefined;
    restrictSecurityAddsFromEffect: (blockedEffectSeat: import("@aegis/shared").Seat, granterSeat: import("@aegis/shared").Seat, duration: import("@aegis/shared").EffectDuration) => void;
    reactivateOnPlay: ((permanentId: string, opts?: {
        timings?: import("@aegis/shared").EffectTiming[];
        chooseOne?: boolean;
        outsideTriggerWindow?: boolean;
        continueEffectAfterAttackDeclaration?: () => Promise<void>;
    }) => Promise<boolean>) | undefined;
};
//# sourceMappingURL=session.d.ts.map
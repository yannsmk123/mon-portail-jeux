import { EffectTiming, CardInstance, type Seat } from "@aegis/shared";
import type { EffectContext } from "../EffectContext.js";
import type { PrimitivesContext } from "./context.js";
/**
 * Firing an Option's effect, and the buses reporting cards that leave the deck.
 */
export declare function createOptionEffectsVerbs(pc: PrimitivesContext): {
    fireOptionUsed: (usedInstanceId: string, usedOptionCost?: number) => Promise<void>;
    fireOnDiscardLibrary: (deckSeat: Seat, trashedInstanceIds: string[]) => Promise<void>;
    fireWhenTrashedFromDeck: (cardId: string, instanceId?: string, byEffectCardId?: string) => Promise<void>;
    resolveCardEffect: (ctx: EffectContext, cardId: string, timing: EffectTiming) => Promise<boolean>;
    useOptionFromHand: (ctx: EffectContext, usedInstanceId: string, usedOptionCost?: number, opts?: {
        payCost?: boolean;
        costDelta?: number;
        paymentHandled?: boolean;
    }) => Promise<CardInstance[]>;
};
//# sourceMappingURL=optionEffects.d.ts.map
import { Permanent, EffectDuration, CardInstance, type CardDefinition, type PreventionKeyword, type PlayerState, type Seat, type ZoneRef } from "@aegis/shared";
import { GameStateAccess } from "../../state/access.js";
import { ContinuousEffectLedger } from "../continuous.js";
import { SubTriggerRegistry } from "../subtriggers.js";
import type { Primitives } from "../EffectContext.js";
import type { PrimitivesEngine } from "./types.js";
import { createSharedHelpers } from "./helpers.js";
/**
 * Two verbs take an argument the published contract deliberately leaves out, for
 * callers inside this folder only. The modules reach each other through `fx`, so
 * `fx` has to be the wider implementation type or those calls stop compiling.
 */
export interface InternalVerbs {
    draw: (seat: Seat, n: number, opts?: {
        excludeInstanceIds?: readonly string[];
        drawReason?: "digivolution";
    }) => Promise<CardInstance[]>;
    relocatePermanent: (destPermanentId: string, sourcePermanentId: string, opts?: {
        belowTop?: boolean;
        shedOwnCards?: boolean;
        faceUp?: boolean;
    }, emitMovementEvents?: boolean) => boolean;
}
/**
 * Everything the verb modules share: the authoritative state and the ledgers, the
 * small readers over them, and two late-bound slots.
 *
 * `fx` is the assembled verb set, `helpers` the shared non-verb logic. Both are
 * filled in before any verb can run, which is what lets the modules call each
 * other: they were one closure before this split, and every name in it was in
 * scope for every other.
 */
export type PrimitivesContext = ReturnType<typeof createContextState> & {
    fx: Primitives & InternalVerbs;
    helpers: ReturnType<typeof createSharedHelpers>;
};
declare function createContextState(engine: PrimitivesEngine): {
    sequences: {
        delayedMemorySequence: number;
        stripSequence: number;
    };
    customGrants: Map<string, {
        grant: Record<string, unknown>;
        duration: EffectDuration;
    }[]>;
    engine: PrimitivesEngine;
    state: import("@aegis/shared").GameState;
    access: GameStateAccess;
    ledger: import("../modifiers.js").ModifierLedger;
    continuous: ContinuousEffectLedger;
    decoyCostPermanentIds: Set<string>;
    subTriggers: SubTriggerRegistry;
    effectSeatStack: Seat[];
    effectSourceKindsStack: string[][];
    effectSourcePermanentIdStack: (string | undefined)[];
    effectTargetsEmittedStack: Set<string>[];
    emitDeletionPrevented: (keyword: PreventionKeyword, saved: Permanent, paidPermanentId?: string, paidCardId?: string) => void;
    currentHandAddProvenance: () => {
        ownerSeat: Seat;
        isDigimonEffect: boolean;
    } | undefined;
    digiXrosZoneExpansions: Map<Seat, {
        zones: ZoneRef[];
        duration: EffectDuration;
        activationTurnCount: number;
        activationTurnSeat: Seat;
        perPlay?: boolean;
        pendingPlayInstanceId?: string;
        materialLimits?: Partial<Record<ZoneRef, number>>;
    }[]>;
    digiXrosExpansionIsActive: (entry: {
        duration: EffectDuration;
        activationTurnCount: number;
        activationTurnSeat: Seat;
    }, seat: Seat) => boolean;
    activeDigiXrosExpansions: (seat: Seat) => {
        zones: ZoneRef[];
        duration: EffectDuration;
        activationTurnCount: number;
        activationTurnSeat: Seat;
        perPlay?: boolean;
        pendingPlayInstanceId?: string;
        materialLimits?: Partial<Record<ZoneRef, number>>;
    }[];
    addDigiXrosExpansion: (seat: Seat, zones: ZoneRef[], duration: EffectDuration, perPlay?: boolean, pendingPlayInstanceId?: string, materialLimits?: Partial<Record<ZoneRef, number>>) => void;
    player: (seat: Seat) => PlayerState;
    dropPermanentLedgers: (permanentId: string) => void;
    promotedTopNeedsInvalidRuleTrash: (definition: CardDefinition) => boolean;
    continuousPass: () => boolean;
    continuousOpt: () => {
        continuous: boolean;
    } | undefined;
    durationForTarget: (permanentId: string, duration: EffectDuration) => EffectDuration;
};
/** The shared context, with both late-bound slots filled. */
export declare function createPrimitivesContext(engine: PrimitivesEngine): PrimitivesContext;
export {};
//# sourceMappingURL=context.d.ts.map
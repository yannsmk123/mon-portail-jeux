import { Permanent, CardInstance, type CardDefinition, type Seat, type ZoneRef } from "@aegis/shared";
import type { Restriction } from "../EffectContext.js";
import type { PrimitivesContext } from "./context.js";
/**
 * Logic more than one verb module needs, and that is not itself a verb: the
 * restriction reads, the return filters, and the snapshots a deletion leaves behind.
 */
export declare function createSharedHelpers(pc: PrimitivesContext): {
    effectDrivenPlayCost: (instanceId: string, definition: CardDefinition, controllerSeat: Seat, explicitReduction?: number, useAsOption?: boolean, explicitOverride?: number, originZone?: ZoneRef, projectOnly?: boolean, simultaneousPlayCount?: number, reservedInstanceIds?: readonly string[]) => Promise<number>;
    adjustedEvoCost: (seat: Seat, target: Permanent, base: number, into: CardDefinition, costDelta?: number) => number;
    permanentByTopInstance: (instanceId: string) => string | undefined;
    snapshotDeletedPermanents: (permanentIds: readonly string[]) => {
        permanentId: string;
        controllerSeat: Seat;
        topCardId: string;
        inheritedHostIsDigimon: boolean;
        stackInstanceIds: string[];
        faceDownSourceInstanceIds: string[];
    }[];
    filterBouncePrevented: (instanceIds: string[], destination: "hand" | "deck" | "security") => Promise<string[]>;
    filterLockedStackReturns: (instanceIds: string[], byEffectSeat?: Seat) => string[];
    fireWhenReturnedPermanentsLeave: (instanceIds: string[], opts?: {
        byEffectSeat?: Seat;
    }) => Promise<void>;
    detachPermanentTopsToHand: (instanceIds: string[], opts?: {
        silent?: boolean;
        byEffectSeat?: Seat;
    }) => Promise<CardInstance[]>;
    isOpponentEffectAgainst: (permanentId: string, effectSeat?: Seat) => boolean | undefined;
    isRestricted: (permanentId: string, restriction: Restriction, effectSeat?: Seat) => boolean;
};
//# sourceMappingURL=helpers.d.ts.map
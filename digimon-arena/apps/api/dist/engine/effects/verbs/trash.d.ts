import { CardInstance, type Seat, type ServerEvent } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Trashing loose cards and a permanent's digivolution cards.
 */
type TrashedSources = NonNullable<Extract<ServerEvent, {
    kind: "cardsMoved";
}>["trashedSources"]>;
export declare function createTrashVerbs(pc: PrimitivesContext): {
    trash: (instanceIds: string[], opts?: {
        byEffectSeat?: Seat;
        byRule?: boolean;
        trashedSources?: TrashedSources;
    }) => Promise<CardInstance[]>;
    trashBreedingPermanent: (seat: Seat, opts?: {
        byEffectSeat?: Seat;
    }) => Promise<CardInstance[]>;
    trashDigivolutionCards: (hostPermanentId: string, instanceIds: string[], opts?: {
        byEffectSeat?: Seat;
        byEffectCardId?: string;
        isDigiBurst?: boolean;
    }) => Promise<CardInstance[]>;
    canTrashDigivolutionCard: (instanceId: string) => boolean;
};
export {};
//# sourceMappingURL=trash.d.ts.map
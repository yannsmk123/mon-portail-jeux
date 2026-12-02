import { Permanent, type ZoneRef } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * Playing a card from hand or security.
 */
export declare function createPlayVerbs(pc: PrimitivesContext): {
    playFromHand: (instanceIds: string[], opts?: {
        payCost?: boolean;
        suspended?: boolean;
        costDelta?: number;
    }) => Promise<Permanent[]>;
    playFromSecurity: (instanceId: string, opts?: {
        payCost?: boolean;
    }) => Promise<Permanent | undefined>;
    playInstances: (instanceIds: string[], opts?: {
        payCost?: boolean;
        suspended?: boolean;
        breeding?: boolean;
        costDelta?: number;
        costDeltaByPlay?: Record<string, number>;
        costOverride?: number;
        suppressOnPlayEffects?: boolean;
        effectSourceCardId?: string;
        playedByDecode?: boolean;
        digiXrosMaterialInstanceIds?: string[];
        digiXrosMaterialInstanceIdsByPlay?: Record<string, string[]>;
        assemblyMaterialInstanceIds?: string[];
        assemblyMaterialInstanceIdsByPlay?: Record<string, string[]>;
        hostPermanentIds?: Record<string, string>;
        playedFromZone?: ZoneRef;
    }) => Promise<Permanent[]>;
    placeOptionAsPermanent: (instanceId: string) => Promise<Permanent | undefined>;
};
//# sourceMappingURL=play.d.ts.map
import { ArraySchema } from "@colyseus/schema";
import type { AppFusionRoute, DigivolveRoute, DnaDigivolveRoute, Permanent } from "@aegis/shared";
export declare function sameNumericMap(left: ReadonlyMap<string, number>, right: ReadonlyMap<string, number>): boolean;
/**
 * Overwrite a synchronized string list only when its contents actually changed.
 *
 * The keyword and affordance projections run for every permanent and every hand card on every
 * continuous recompute — several times per player action — and a clear-and-refill marks the list
 * dirty even when the contents come back identical, costing the encoder a re-serialization each
 * pass. Same result, written only on a real change.
 */
export declare function replaceIfChanged(target: ArraySchema<string>, values: readonly string[]): void;
export declare function replaceDigivolveRoutesIfChanged(target: ArraySchema<DigivolveRoute>, values: readonly DigivolveRoute[]): void;
export declare function replaceDnaDigivolveRoutesIfChanged(target: ArraySchema<DnaDigivolveRoute>, values: readonly DnaDigivolveRoute[]): void;
export declare function replaceAppFusionRoutesIfChanged(target: ArraySchema<AppFusionRoute>, values: readonly AppFusionRoute[]): void;
/** Reset one permanent's four projected attack affordances before a fresh sync pass. */
export declare function clearAttackProjection(perm: Permanent): void;
//# sourceMappingURL=schemaSync.d.ts.map
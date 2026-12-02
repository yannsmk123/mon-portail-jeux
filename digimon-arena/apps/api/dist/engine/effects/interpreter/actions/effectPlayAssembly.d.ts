import type { EffectContext } from "../../EffectContext.js";
import { type LooseCandidate } from "../targeting/loose.js";
import { type EffectPlayDigiXrosOptions } from "./effectPlayDigiXros.js";
import { type Permanent } from "@aegis/shared";
export interface EffectPlayAssemblyPreparation {
    assemblyMaterialInstanceIdsByPlay: Record<string, string[]>;
    assemblyReductionByPlay: Record<string, number>;
}
export interface AvailableEffectPlayAssembly {
    reduction: number;
    materialInstanceIds: string[];
}
/** Return the largest-reduction printed Assembly recipe currently available in trash. */
export declare function availableEffectPlayAssembly(ctx: EffectContext, playedCard: LooseCandidate, reservedMaterialInstanceIds?: readonly string[]): AvailableEffectPlayAssembly | undefined;
/** Return only the reduction for single-card affordability checks. */
export declare function availableEffectPlayAssemblyReduction(ctx: EffectContext, playedCard: LooseCandidate, reservedMaterialInstanceIds?: readonly string[]): number;
/**
 * Prepare every optional Assembly declaration in one effect-play batch.
 *
 * Selection belongs in the interpreter because it owns the seat-scoped decision API. The play
 * primitive receives only validated assignments and performs the atomic material placement before
 * opening each played Digimon's On Play window.
 */
export declare function prepareEffectPlayAssembly(ctx: EffectContext, playedCards: readonly LooseCandidate[], reservedMaterialInstanceIds?: readonly string[]): Promise<EffectPlayAssemblyPreparation>;
type EffectPlayOptions = Parameters<EffectContext["fx"]["playInstances"]>[1];
/**
 * Play selected loose cards through the one effect-play seam that always prepares DigiXros and
 * Assembly. DigiXros is prepared first, so Assembly cannot reuse its materials. A caller that
 * already ran its own DigiXros choice passes the result, even an empty one, so the player is not
 * asked twice.
 */
export declare function playEffectInstances(ctx: EffectContext, playedCards: readonly LooseCandidate[], options?: EffectPlayOptions, digiXrosOptions?: EffectPlayDigiXrosOptions): Promise<Permanent[]>;
export {};
//# sourceMappingURL=effectPlayAssembly.d.ts.map
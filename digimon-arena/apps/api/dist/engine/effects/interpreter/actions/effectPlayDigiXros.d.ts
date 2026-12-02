import type { EffectContext } from "../../EffectContext.js";
import { type DigiXrosPlanInput } from "#api/engine/actions/digiXros";
import { type LooseCandidate } from "../targeting/loose.js";
import { type ZoneRef } from "@aegis/shared";
export interface EffectPlayDigiXrosOptions {
    /**
     * Zones the playing effect itself opens for DigiXros, with no count limit and no Tamer cost
     * (BT10-104: "you may also place cards from your trash").
     */
    extraMaterialZones?: readonly ZoneRef[];
    capturePlayPlan?: (plan: DigiXrosPlanInput) => void;
    /** The resolving source counts as this named material when a ruling permits it (AD1-006). */
    sourceMaterial?: {
        instanceId: string;
        nameEn: string;
    };
}
/**
 * Prepare every optional DigiXros declaration in one effect-play batch.
 *
 * DigiXros is declared inside the play procedure, immediately before paying the play cost
 * (comprehensive §7-2-3-2), and effects that play a card also apply to a DigiXros play
 * (§7-2-2-13). The official Q&A confirms it for effect plays: Q5397 (a <Delay> play may declare
 * DigiXros or Assembly), Q2104 and Q2352 (DigiXros performed while a Digimon is played by an
 * effect). No printed card forbids it, so every effect play offers it. Declining, or having no
 * legal materials, plays the card normally (§7-2-2-12: a DigiXros isn't mandatory).
 *
 * Returns the chosen materials per played instance. `reservedMaterialInstanceIds` are cards the
 * caller already committed elsewhere in the batch.
 */
export declare function prepareEffectPlayDigiXros(ctx: EffectContext, playedCards: readonly LooseCandidate[], reservedMaterialInstanceIds?: readonly string[], options?: EffectPlayDigiXrosOptions): Promise<Record<string, string[]>>;
//# sourceMappingURL=effectPlayDigiXros.d.ts.map
import type { CardInstance } from "@aegis/shared";
import type { GameEngine } from "../../GameEngine.js";
/**
 * Resolve only `wouldBePlayed` replacements before an effect-driven DigiXros picker.
 * The ordinary BeforePayCost reducers remain at the canonical payment point; engine early seam
 * exists so a replacement can grant its material zones before the picker builds candidates.
 */
export declare function prepareDigiXrosPlay(engine: GameEngine, instanceId: string): Promise<string[]>;
export declare function prepareDigiXrosPlays(engine: GameEngine, instanceIds: readonly string[], simultaneousPlayCount?: number): Promise<Record<string, string[]>>;
/** Joint material/payment bound: a paid Shoutmon cannot simultaneously earn a material discount. */
export declare function maximumPreparedDigiXrosReduction(engine: GameEngine, instance: CardInstance): number;
//# sourceMappingURL=digiXros.d.ts.map
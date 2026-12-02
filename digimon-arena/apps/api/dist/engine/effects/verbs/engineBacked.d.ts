import type { Primitives } from "../EffectContext.js";
import type { PrimitivesContext } from "./context.js";
/**
 * The verbs that are a single pass to the engine or a ledger. They were written
 * inline in the returned object rather than as named closures, and stay that way;
 * the Pick is what gives their parameters types, as the object literal used to.
 */
export declare function createEngineBackedVerbs(pc: PrimitivesContext): Pick<Primitives, "setTurnEndMinMemory" | "linkCostReductionUsed" | "markLinkCostReductionUsed" | "customEffectGrants" | "clearPreparedDigiXrosPlay" | "preparedDigiXrosMaterials" | "prepareDigiXrosPlay" | "prepareDigiXrosPlays">;
//# sourceMappingURL=engineBacked.d.ts.map
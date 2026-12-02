import { getCompiledCard } from "@aegis/shared";
import { registerIrCard } from "../../engine/effects/interpreter.js";
const catalogCompiled = getCompiledCard("BT2-094");
if (catalogCompiled === undefined) {
    throw new Error("Missing compiled IR for BT2-094");
}
export const compiled = catalogCompiled;
registerIrCard("BT2-094", compiled);

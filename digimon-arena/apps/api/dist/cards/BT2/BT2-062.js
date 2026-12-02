import { getCompiledCard } from "@aegis/shared";
import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = getCompiledCard("BT2-062");
registerIrCard("BT2-062", compiled);

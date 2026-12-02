import { compiledEffects } from "@aegis/shared";
import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = compiledEffects["ST2-07"];
registerIrCard("ST2-07", compiled);

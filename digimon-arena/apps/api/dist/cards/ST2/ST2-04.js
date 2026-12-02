import { compiledEffects } from "@aegis/shared";
import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = compiledEffects["ST2-04"];
registerIrCard("ST2-04", compiled);

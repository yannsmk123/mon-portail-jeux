import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [{ trigger: "OnDeletion", isInherited: true, actions: [{ kind: "GainMemory", amount: 1 }] }],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-030", compiled);
export default compiled;

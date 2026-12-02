import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        { trigger: "Static", actions: [], keywords: [{ keyword: "Blocker", raw: "＜Blocker＞" }] },
        { trigger: "WhenAttacking", actions: [{ kind: "GainMemory", amount: -2 }] },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-072", compiled);
export default compiled;

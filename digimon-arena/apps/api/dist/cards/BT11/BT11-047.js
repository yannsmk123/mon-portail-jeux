import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [{ trigger: "StartOfYourTurn", actions: [{ kind: "Draw", controller: "mine", amount: 1 }] }],
    coverage: "full",
    residual: [],
};
registerIrCard("BT11-047", compiled);

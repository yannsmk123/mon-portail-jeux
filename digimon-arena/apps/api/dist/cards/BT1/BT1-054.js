import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "ModifyDP",
                    target: { filter: { controller: "opponent", kind: ["Digimon"] }, count: 1 },
                    amount: -2000,
                    duration: "forTheTurn",
                    condition: { kind: "memoryAtLeast", value: 3, controller: "mine" },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-054", compiled);
export default compiled;

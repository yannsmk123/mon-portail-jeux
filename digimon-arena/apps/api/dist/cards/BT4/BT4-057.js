import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "GainMemory",
                    amount: 1,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT4-057", compiled);

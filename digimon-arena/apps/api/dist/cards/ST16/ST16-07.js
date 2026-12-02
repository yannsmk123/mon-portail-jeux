import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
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
registerIrCard("ST16-07", compiled);

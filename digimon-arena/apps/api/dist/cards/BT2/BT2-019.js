import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "GainMemory",
                    amount: 1,
                    condition: { kind: "attackTargetsPlayer" },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT2-019", compiled);
